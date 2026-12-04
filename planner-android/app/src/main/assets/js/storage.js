/**
 * Planner browser persistence adapter.
 *
 * This module is the only layer that talks directly to Web Storage.
 * It deliberately preserves the existing keys and JSON payloads so
 * current user data and backup compatibility remain unchanged.
 */
(function (global) {
  "use strict";

  function read(key) {
    try {
      return global.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function write(key, value) {
    try {
      global.localStorage.setItem(key, value);
      return true;
    } catch (error) {
      return false;
    }
  }

  global.PlannerStorage = Object.freeze({ read: read, write: write });
})(window);
