'use strict';

/**
 * Single access point for browser Web Storage.
 * Preserve native getItem/setItem behavior, including thrown storage errors,
 * so existing migration and save-failure handling remains unchanged.
 */
(function (global) {
  const storage = global.localStorage;
  global.PlannerStorage = Object.freeze({
    getItem(key) { return storage.getItem(key); },
    setItem(key, value) { return storage.setItem(key, value); }
  });
})(window);
