using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Text.Json;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace GenealogyOfIdeas;

static class Program
{
    [STAThread]
    static void Main()
    {
        // One window only: two copies would compete for the same saved progress.
        using var mutex = new Mutex(true, @"Local\GenealogyOfIdeas.SingleInstance", out var isFirst);
        using var activate = new EventWaitHandle(false, EventResetMode.AutoReset, @"Local\GenealogyOfIdeas.Activate");
        if (!isFirst)
        {
            AllowSetForegroundWindow(-1);
            activate.Set();
            return;
        }

        ApplicationConfiguration.Initialize();
        var window = new MainWindow();
        var wait = ThreadPool.RegisterWaitForSingleObject(activate, (_, _) =>
        {
            try { window.BeginInvoke(window.BringForward); }
            catch (InvalidOperationException) { /* The window is opening or closing. */ }
        }, null, Timeout.Infinite, false);
        Application.Run(window);
        wait.Unregister(null);
    }

    [DllImport("user32.dll")]
    static extern bool AllowSetForegroundWindow(int processId);
}

sealed class MainWindow : Form
{
    // Reading progress is stored under this address, so it must never change.
    const string Host = "genealogy-of-ideas.example";
    const string StartUrl = $"https://{Host}/index.html";

    static readonly string DataFolder = Path.Combine(
        Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "GenealogyOfIdeas");
    static readonly string WindowFile = Path.Combine(DataFolder, "window.json");

    readonly WebView2 web = new() { Dock = DockStyle.Fill };
    bool fullScreen;
    FormWindowState stateBeforeFullScreen;
    Rectangle boundsBeforeFullScreen;

    record SavedWindow(int X, int Y, int Width, int Height, bool Maximized);

    public MainWindow()
    {
        Text = "Genealogy of Ideas";
        Icon = Icon.ExtractAssociatedIcon(Environment.ProcessPath!);
        MinimumSize = new Size(560, 480);
        var dark = SystemUsesDarkApps();
        ApplyTheme(dark, dark ? "#1d1b18" : "#ffffff", dark ? "#ece8e1" : "#1c1917");
        RestoreWindow();
        Controls.Add(web);
        Load += async (_, _) => await StartAsync();
        FormClosing += (_, _) => SaveWindow();
    }

    static bool SystemUsesDarkApps() => Microsoft.Win32.Registry.GetValue(
        @"HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Themes\Personalize",
        "AppsUseLightTheme", 1) is 0;

    async Task StartAsync()
    {
        var webData = Path.Combine(DataFolder, "WebView2");
        try
        {
            // Check first: otherwise Edge shows its own dialog, which doesn't name this app.
            Directory.CreateDirectory(webData);
            using (File.Create(Path.Combine(webData, "write-test.tmp"), 1, FileOptions.DeleteOnClose)) { }
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
            Fail($"Your progress can't be saved, because this folder can't be written to:\n\n{webData}\n\n{ex.Message}");
            return;
        }

        try
        {
            var env = await CoreWebView2Environment.CreateAsync(null, webData);
            await web.EnsureCoreWebView2Async(env);
        }
        catch (WebView2RuntimeNotFoundException)
        {
            Fail("This app needs the Microsoft Edge WebView2 Runtime. Install it from Microsoft, then open the app again.");
            return;
        }
        catch (Exception ex)
        {
            if (IsDisposed || Disposing) return; // Closed while starting.
            Fail($"The app couldn't start its web view. Your saved progress has not been changed; it is in:\n\n{webData}\n\n{ex.Message}");
            return;
        }
        if (IsDisposed || Disposing) return;

        var core = web.CoreWebView2;
        core.Settings.IsStatusBarEnabled = false;
        core.Settings.AreDevToolsEnabled = Debugger.IsAttached;
        core.Settings.IsPasswordAutosaveEnabled = false;
        core.Settings.IsGeneralAutofillEnabled = false;
        core.SetVirtualHostNameToFolderMapping(Host, Path.Combine(AppContext.BaseDirectory, "app"),
            CoreWebView2HostResourceAccessKind.DenyCors);

        core.DocumentTitleChanged += (_, _) => Text = core.DocumentTitle;
        core.WebMessageReceived += OnMessage;
        core.DownloadStarting += OnDownload;
        core.NewWindowRequested += (_, e) => { e.Handled = true; OpenInBrowser(e.Uri); };
        core.NavigationStarting += (_, e) =>
        {
            if (Uri.TryCreate(e.Uri, UriKind.Absolute, out var uri) && uri.Host == Host) return;
            e.Cancel = true;
            OpenInBrowser(e.Uri);
        };
        core.Navigate(StartUrl);
        web.Focus();
    }

    void Fail(string message)
    {
        MessageBox.Show(this, message, Text, MessageBoxButtons.OK, MessageBoxIcon.Error);
        Close();
    }

    void OnMessage(object? sender, CoreWebView2WebMessageReceivedEventArgs e)
    {
        using var doc = JsonDocument.Parse(e.WebMessageAsJson);
        var msg = doc.RootElement;
        switch (msg.GetProperty("type").GetString())
        {
            case "theme":
                ApplyTheme(msg.GetProperty("dark").GetBoolean(),
                    msg.GetProperty("background").GetString()!, msg.GetProperty("text").GetString()!);
                break;
            case "fullscreen":
                ToggleFullScreen();
                break;
        }
    }

    // Exports go wherever the user picks, instead of silently into Downloads.
    void OnDownload(object? sender, CoreWebView2DownloadStartingEventArgs e)
    {
        e.Handled = true;
        var deferral = e.GetDeferral();
        BeginInvoke(() =>
        {
            using (deferral)
            using (var dialog = new SaveFileDialog
            {
                FileName = Path.GetFileName(e.ResultFilePath),
                Filter = Path.GetExtension(e.ResultFilePath) == ".json"
                    ? "JSON file|*.json|All files|*.*" : "Text file|*.txt|All files|*.*",
            })
            {
                if (dialog.ShowDialog(this) == DialogResult.OK) e.ResultFilePath = dialog.FileName;
                else e.Cancel = true;
            }
        });
    }

    static void OpenInBrowser(string address)
    {
        if (Uri.TryCreate(address, UriKind.Absolute, out var uri) && uri.Scheme is ("https" or "http"))
            Process.Start(new ProcessStartInfo(uri!.AbsoluteUri) { UseShellExecute = true });
    }

    public void BringForward()
    {
        if (WindowState == FormWindowState.Minimized) WindowState = FormWindowState.Normal;
        Activate();
    }

    void ToggleFullScreen()
    {
        fullScreen = !fullScreen;
        if (fullScreen)
        {
            stateBeforeFullScreen = WindowState == FormWindowState.Maximized ? FormWindowState.Maximized : FormWindowState.Normal;
            boundsBeforeFullScreen = NormalBounds;
            WindowState = FormWindowState.Normal;
            FormBorderStyle = FormBorderStyle.None;
            WindowState = FormWindowState.Maximized;
        }
        else
        {
            FormBorderStyle = FormBorderStyle.Sizable;
            WindowState = FormWindowState.Normal;
            Bounds = boundsBeforeFullScreen; // Changing the border resizes the window, so put it back.
            WindowState = stateBeforeFullScreen;
        }
    }

    Rectangle NormalBounds => WindowState == FormWindowState.Normal ? Bounds : RestoreBounds;

    void RestoreWindow()
    {
        var screen = Screen.PrimaryScreen!.WorkingArea;
        StartPosition = FormStartPosition.Manual;
        Size = new Size(Math.Min(1440, screen.Width * 9 / 10), Math.Min(920, screen.Height * 9 / 10));
        Location = new Point(screen.X + (screen.Width - Width) / 2, screen.Y + (screen.Height - Height) / 2);
        try
        {
            if (!File.Exists(WindowFile)) return;
            var saved = JsonSerializer.Deserialize<SavedWindow>(File.ReadAllText(WindowFile));
            if (saved is null) return;
            var bounds = new Rectangle(saved.X, saved.Y, saved.Width, saved.Height);
            // Ignore a position on a monitor that is no longer connected.
            var titleBar = new Rectangle(bounds.X, bounds.Y, bounds.Width, 32);
            if (Screen.AllScreens.Any(s => Rectangle.Intersect(s.WorkingArea, titleBar) is { Width: > 100, Height: > 10 }))
                Bounds = bounds;
            if (saved.Maximized) WindowState = FormWindowState.Maximized;
        }
        catch (Exception ex) when (ex is IOException or JsonException or UnauthorizedAccessException)
        {
            // An unreadable file only costs the remembered position.
        }
    }

    void SaveWindow()
    {
        var b = fullScreen ? boundsBeforeFullScreen : NormalBounds;
        var maximized = (fullScreen ? stateBeforeFullScreen : WindowState) == FormWindowState.Maximized;
        try
        {
            Directory.CreateDirectory(DataFolder);
            File.WriteAllText(WindowFile, JsonSerializer.Serialize(
                new SavedWindow(b.X, b.Y, b.Width, b.Height, maximized)));
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
            // Not worth keeping the window open for.
        }
    }

    // Windows 11 title bar colours; older versions ignore the ones they don't know.
    void ApplyTheme(bool dark, string background, string text)
    {
        var back = ColorTranslator.FromHtml(background);
        BackColor = back;
        web.DefaultBackgroundColor = back;
        SetAttribute(20, dark ? 1 : 0);                                       // DWMWA_USE_IMMERSIVE_DARK_MODE
        SetAttribute(35, ColorTranslator.ToWin32(back));                      // DWMWA_CAPTION_COLOR
        SetAttribute(36, ColorTranslator.ToWin32(ColorTranslator.FromHtml(text))); // DWMWA_TEXT_COLOR
    }

    void SetAttribute(int attribute, int value) => DwmSetWindowAttribute(Handle, attribute, ref value, sizeof(int));

    [DllImport("dwmapi.dll")]
    static extern int DwmSetWindowAttribute(IntPtr window, int attribute, ref int value, int size);
}
