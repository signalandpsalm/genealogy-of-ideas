package io.github.signalandpsalm.genealogy;

import android.content.Context;
import android.database.Cursor;
import android.database.SQLException;
import android.database.sqlite.SQLiteDatabase;
import android.database.sqlite.SQLiteOpenHelper;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.File;

/** The reader's progress, notes, custom entries and settings, one row per saved item. */
final class Store extends SQLiteOpenHelper {
    private static final String NAME = "genealogy.db";
    // Android cannot read back a row over about 2 MB, so refuse one rather than lose it.
    private static final int MAX_LENGTH = 600_000;

    private static volatile boolean setAside;

    Store(Context context) {
        super(context, NAME, null, 1, broken -> {
            // Android would delete a damaged database. Set it aside instead, so it could be rescued.
            String path = broken.getPath();
            broken.close();
            String aside = path + ".damaged-" + System.currentTimeMillis();
            if (!new File(path).renameTo(new File(aside))) {
                throw new SQLException("The damaged database could not be set aside.");
            }
            new File(path + "-journal").renameTo(new File(aside + "-journal"));
            setAside = true;
        });
        setWriteAheadLoggingEnabled(false); // every save is complete on disk before it returns
    }

    @Override
    public void onCreate(SQLiteDatabase db) {
        db.execSQL("CREATE TABLE items (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL)");
    }

    @Override
    public void onUpgrade(SQLiteDatabase db, int from, int to) {}

    /** True once after a damaged database was replaced by an empty one. */
    static boolean takeDamagedNotice() {
        boolean notice = setAside;
        setAside = false;
        return notice;
    }

    /** Everything, as a JSON object of key to value. */
    String loadAll() throws JSONException {
        JSONObject all = new JSONObject();
        try (Cursor row = getReadableDatabase().rawQuery("SELECT key, value FROM items", null)) {
            while (row.moveToNext()) all.put(row.getString(0), row.getString(1));
        }
        return all.toString();
    }

    boolean store(String key, String value) {
        if (value.length() > MAX_LENGTH) return false;
        try {
            getWritableDatabase().execSQL("INSERT OR REPLACE INTO items (key, value) VALUES (?, ?)",
                    new Object[] {key, value});
            return true;
        } catch (SQLException e) {
            return false;
        }
    }

    boolean remove(String key) {
        try {
            getWritableDatabase().execSQL("DELETE FROM items WHERE key = ?", new Object[] {key});
            return true;
        } catch (SQLException e) {
            return false;
        }
    }
}
