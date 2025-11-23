/**
 * Module ID: 90
 * Category: modules
 * Size: 1855 bytes
 * Extracted from Tornado Cash UI bundle
 */

90: function (e, c, t) {
          "use strict";
          ((c.__esModule = !0), (c.default = void 0));
          var f,
            i = (f = t(91)) && f.__esModule ? f : { default: f },
            s = t(18);
          function a(e, c) {
            for (var t = 0; t < c.length; t++) {
              var f = c[t];
              ((f.enumerable = f.enumerable || !1),
                (f.configurable = !0),
                "value" in f && (f.writable = !0),
                Object.defineProperty(e, f.key, f));
            }
          }
          var d = (function () {
            function e() {}
            var c, t;
            return (
              (e.getParser = function (e, c) {
                if ((void 0 === c && (c = !1), "string" != typeof e)) throw new Error("UserAgent should be a string");
                return new i.default(e, c);
              }),
              (e.parse = function (e) {
                return new i.default(e).getResult();
              }),
              (c = e),
              (t = [
                {
                  key: "BROWSER_MAP",
                  get: function () {
                    return s.BROWSER_MAP;
                  },
                },
                {
                  key: "ENGINE_MAP",
                  get: function () {
                    return s.ENGINE_MAP;
                  },
                },
                {
                  key: "OS_MAP",
                  get: function () {
                    return s.OS_MAP;
                  },
                },
                {
                  key: "PLATFORMS_MAP",
                  get: function () {
                    return s.PLATFORMS_MAP;
                  },
                },
              ]) && a(c, t),
              e
            );
          })();
          ((c.default = d), (e.exports = c.default));
        }