package io.github.signalandpsalm.genealogy;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageInfo;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.JsResult;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import org.json.JSONException;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/** Shows the web app, which is packed into the APK under assets/app. */
public final class MainActivity extends Activity {
    private static final String HOST = "genealogy-of-ideas.example";
    private static final String HOME = "https://" + HOST + "/index.html";
    private static final int MIN_WEBVIEW = 120; // the stylesheet uses CSS nesting
    private static final int PICK_FILE = 1;
    private static final int SAVE_FILE = 2;

    private FrameLayout root;
    private WebView web;
    private Store store;
    private ValueCallback<Uri[]> pendingPick;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        root = new FrameLayout(this);
        root.setBackgroundColor(getColor(R.color.page));
        setContentView(root);
        fitSystemBars();
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0, this::goBack);
        }

        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) {
            WebView.setWebContentsDebuggingEnabled(true);
        }
        store = new Store(this);
        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.page));
        root.addView(web);

        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setUseWideViewPort(true);
        settings.setBuiltInZoomControls(true);
        settings.setDisplayZoomControls(false);
        settings.setAllowFileAccess(false);

        web.setWebViewClient(new Client());
        web.setWebChromeClient(new Chrome());
        web.addJavascriptInterface(new Bridge(), "GenealogyAndroid");
        if (saved == null || web.restoreState(saved) == null) web.loadUrl(HOME);
        warnIfWebViewIsOld();
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        if (web != null) web.saveState(out);
    }

    @Override
    protected void onPause() {
        if (web != null) web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onDestroy() {
        dropWebView();
        store.close();
        super.onDestroy();
    }

    private void dropWebView() {
        if (web == null) return;
        root.removeAllViews();
        web.destroy();
        web = null;
    }

    // ---- Window ----

    /** Keeps the page clear of the status bar, navigation bar, camera cutout and keyboard. */
    private void fitSystemBars() {
        if (Build.VERSION.SDK_INT < 30) return; // older versions do this themselves
        getWindow().setDecorFitsSystemWindows(false);
        root.setOnApplyWindowInsetsListener((view, insets) -> {
            Insets in = insets.getInsets(WindowInsets.Type.systemBars()
                    | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            view.setPadding(in.left, in.top, in.right, in.bottom);
            return WindowInsets.CONSUMED;
        });
    }

    @SuppressWarnings("deprecation")
    private void applyTheme(boolean dark, int background) {
        if (web == null) return;
        root.setBackgroundColor(background);
        web.setBackgroundColor(background);
        Window window = getWindow();
        window.setStatusBarColor(Build.VERSION.SDK_INT < 30 ? background : Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= 29) window.setNavigationBarContrastEnforced(false);
        window.setNavigationBarColor(Build.VERSION.SDK_INT < 30 ? background : Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= 30) {
            int light = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                    | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
            window.getInsetsController().setSystemBarsAppearance(dark ? 0 : light, light);
        } else {
            window.getDecorView().setSystemUiVisibility(dark ? 0
                    : View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
        }
    }

    private void warnIfWebViewIsOld() {
        PackageInfo info = WebView.getCurrentWebViewPackage();
        if (info == null || info.versionName == null) return;
        try {
            if (Integer.parseInt(info.versionName.split("\\.")[0]) >= MIN_WEBVIEW) return;
        } catch (NumberFormatException e) {
            return;
        }
        tell("Android System WebView on this device is too old to show the app properly. "
                + "Update it in the Play Store, then open the app again.");
    }

    // ---- Back: close what is open in the page first, then leave the app ----

    private void goBack() {
        if (web == null) return;
        web.evaluateJavascript("Boolean(window.GenealogyApp && GenealogyApp.goBack())", closed -> {
            if (!"true".equals(closed)) moveTaskToBack(true);
        });
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() { // Android 12 and older
        goBack();
    }

    // ---- Files ----

    /** Not in the cache folder: Android may empty that while the file picker is open. */
    private File pendingExport() {
        return new File(getNoBackupFilesDir(), "export.tmp");
    }

    private void tell(String message) {
        runOnUiThread(() -> {
            if (isFinishing() || isDestroyed()) return;
            new AlertDialog.Builder(this).setMessage(message)
                    .setPositiveButton(android.R.string.ok, null).show();
        });
    }

    private void toast(String text) {
        Toast.makeText(this, text, Toast.LENGTH_LONG).show();
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        Uri uri = result == RESULT_OK && data != null ? data.getData() : null;
        if (request == PICK_FILE) {
            if (pendingPick != null) {
                pendingPick.onReceiveValue(uri == null ? null : new Uri[] {uri});
                pendingPick = null;
            } else if (uri != null) {
                // Android closed the app while the picker was open, and the page's request with it.
                toast("Nothing was imported yet. Please choose Import again.");
            }
        } else if (request == SAVE_FILE) {
            if (uri == null) {
                pendingExport().delete();
            } else {
                // Off the main thread: the chosen folder may be a slow cloud drive.
                new Thread(() -> writeExport(uri)).start();
            }
        }
    }

    private void writeExport(Uri uri) {
        File from = pendingExport();
        String outcome = "Exported";
        try (InputStream in = new FileInputStream(from);
                OutputStream out = getContentResolver().openOutputStream(uri, "wt")) {
            byte[] buffer = new byte[65536];
            for (int n; (n = in.read(buffer)) > 0; ) out.write(buffer, 0, n);
        } catch (IOException | RuntimeException e) {
            outcome = "The export could not be saved. Try another folder.";
        }
        from.delete();
        String message = outcome;
        runOnUiThread(() -> toast(message));
    }

    /** What the page can call, as window.GenealogyAndroid. Only the packed page is ever loaded. */
    private final class Bridge {
        /** Empty when the database cannot be read; src/storage.js handles that. */
        @JavascriptInterface
        public String loadAll() {
            try {
                String all;
                try {
                    all = store.loadAll();
                } catch (RuntimeException e) {
                    all = store.loadAll(); // a damaged file has been set aside by now
                }
                if (Store.takeDamagedNotice()) {
                    tell("Your saved progress and notes were damaged and could not be opened. "
                            + "The app starts empty; use View, then Import JSON, to bring back a backup.");
                }
                return all;
            } catch (JSONException | RuntimeException e) {
                tell("Your saved progress and notes could not be opened, so nothing you change now "
                        + "will be saved. Close the app and open it again.");
                return "";
            }
        }

        @JavascriptInterface
        public boolean store(String key, String value) {
            return store.store(key, value);
        }

        @JavascriptInterface
        public boolean remove(String key) {
            return store.remove(key);
        }

        @JavascriptInterface
        public void setTheme(boolean dark, String background) {
            int color;
            try {
                color = Color.parseColor(background);
            } catch (IllegalArgumentException e) {
                return;
            }
            runOnUiThread(() -> applyTheme(dark, color));
        }

        @JavascriptInterface
        public void saveFile(String text, String name, String type) {
            // Kept on disk, so it survives if Android closes the app while the file picker is open.
            try (OutputStream out = new FileOutputStream(pendingExport())) {
                out.write(text.getBytes(StandardCharsets.UTF_8));
            } catch (IOException e) {
                runOnUiThread(() -> toast("The export could not be prepared. Is storage full?"));
                return;
            }
            Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE)
                    .setType(type.split(";")[0])
                    .putExtra(Intent.EXTRA_TITLE, name);
            runOnUiThread(() -> {
                try {
                    startActivityForResult(intent, SAVE_FILE);
                } catch (ActivityNotFoundException e) {
                    toast("This device has no app for saving files.");
                }
            });
        }
    }

    // ---- Page ----

    private final class Client extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            if (!HOST.equals(url.getHost())) return null;
            String path = url.getPath();
            if (path == null || path.isEmpty() || path.equals("/")) path = "/index.html";
            try {
                return new WebResourceResponse(typeOf(path), path.endsWith(".woff2") ? null : "utf-8",
                        getAssets().open("app" + path));
            } catch (IOException e) {
                WebResourceResponse missing = new WebResourceResponse("text/plain", "utf-8",
                        new ByteArrayInputStream(new byte[0]));
                missing.setStatusCodeAndReasonPhrase(404, "Not Found");
                return missing;
            }
        }

        private String typeOf(String path) {
            if (path.endsWith(".html")) return "text/html";
            if (path.endsWith(".css")) return "text/css";
            if (path.endsWith(".js")) return "text/javascript";
            if (path.endsWith(".woff2")) return "font/woff2";
            return "application/octet-stream";
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            if (HOST.equals(url.getHost())) return false;
            String scheme = url.getScheme();
            if ("https".equals(scheme) || "http".equals(scheme)) {
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, url).addCategory(Intent.CATEGORY_BROWSABLE));
                } catch (ActivityNotFoundException e) {
                    toast("This device has no browser to open the link.");
                }
            }
            return true;
        }

        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            // Android may stop the page to free memory; start it again instead of crashing.
            dropWebView();
            recreate();
            return true;
        }
    }

    private final class Chrome extends WebChromeClient {
        @Override
        public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
            if (pendingPick != null) pendingPick.onReceiveValue(null);
            pendingPick = callback;
            // Any type: many file managers do not label .json files as JSON.
            Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
            try {
                startActivityForResult(intent, PICK_FILE);
            } catch (ActivityNotFoundException e) {
                pendingPick = null;
                toast("This device has no app for choosing files.");
                return false;
            }
            return true;
        }

        @Override
        public boolean onJsAlert(WebView view, String url, String message, JsResult result) {
            return ask(message, result, false);
        }

        @Override
        public boolean onJsConfirm(WebView view, String url, String message, JsResult result) {
            return ask(message, result, true);
        }

        private boolean ask(String message, JsResult result, boolean canCancel) {
            AlertDialog.Builder dialog = new AlertDialog.Builder(MainActivity.this)
                    .setMessage(message)
                    .setPositiveButton(android.R.string.ok, (d, which) -> result.confirm())
                    .setOnCancelListener(d -> result.cancel());
            if (canCancel) dialog.setNegativeButton(android.R.string.cancel, (d, which) -> result.cancel());
            dialog.show();
            return true;
        }
    }
}
