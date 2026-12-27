/* Inside the Android app, keeps progress, notes and custom entries in the app's own
   SQLite database instead of the browser's storage. The rest of the page still talks
   to `localStorage`; this stands in for it. Does nothing anywhere else.
   Loaded first, because the theme is read from storage before the page is drawn. */
(function () {
  "use strict";
  var db = window.GenealogyAndroid;
  if (!db || !db.loadAll) return;

  // Read once at the start; every change is written to the database straight away.
  var values = new Map();
  var loaded = false;
  try {
    values = new Map(Object.entries(JSON.parse(db.loadAll())));
    loaded = true;
  } catch (_) {
    // The database could not be read (the app says so). Nothing may be written either:
    // the page believes there are no notes yet, and saving would replace the real ones.
  }

  function check(stored) {
    if (!stored) throw new DOMException("The database refused the write.", "QuotaExceededError");
  }

  var storage = {
    get length() {
      return values.size;
    },
    key: function (i) {
      var keys = Array.from(values.keys());
      return i < keys.length ? keys[i] : null;
    },
    getItem: function (key) {
      key = String(key);
      return values.has(key) ? values.get(key) : null;
    },
    setItem: function (key, value) {
      key = String(key);
      value = String(value);
      if (values.get(key) === value) return;
      check(loaded && db.store(key, value));
      values.set(key, value);
    },
    removeItem: function (key) {
      key = String(key);
      check(loaded && db.remove(key));
      values.delete(key);
    },
    clear: function () {
      Array.from(values.keys()).forEach(storage.removeItem);
    },
  };

  Object.defineProperty(window, "localStorage", { value: storage, configurable: true });
})();
