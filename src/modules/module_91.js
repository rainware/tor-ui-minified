/**
 * Module ID: 91
 * Category: modules
 * Size: 8760 bytes
 * Extracted from Tornado Cash UI bundle
 */

91: function (e, c, t) {
          "use strict";
          ((c.__esModule = !0), (c.default = void 0));
          var f = u(t(92)),
            i = u(t(93)),
            s = u(t(94)),
            a = u(t(95)),
            d = u(t(17));
          function u(e) {
            return e && e.__esModule ? e : { default: e };
          }
          var r = (function () {
            function e(e, c) {
              if ((void 0 === c && (c = !1), null == e || "" === e))
                throw new Error("UserAgent parameter can't be empty");
              ((this._ua = e), (this.parsedResult = {}), !0 !== c && this.parse());
            }
            var c = e.prototype;
            return (
              (c.getUA = function () {
                return this._ua;
              }),
              (c.test = function (e) {
                return e.test(this._ua);
              }),
              (c.parseBrowser = function () {
                var e = this;
                this.parsedResult.browser = {};
                var c = d.default.find(f.default, function (c) {
                  if ("function" == typeof c.test) return c.test(e);
                  if (c.test instanceof Array)
                    return c.test.some(function (c) {
                      return e.test(c);
                    });
                  throw new Error("Browser's test function is not valid");
                });
                return (c && (this.parsedResult.browser = c.describe(this.getUA())), this.parsedResult.browser);
              }),
              (c.getBrowser = function () {
                return this.parsedResult.browser ? this.parsedResult.browser : this.parseBrowser();
              }),
              (c.getBrowserName = function (e) {
                return e ? String(this.getBrowser().name).toLowerCase() || "" : this.getBrowser().name || "";
              }),
              (c.getBrowserVersion = function () {
                return this.getBrowser().version;
              }),
              (c.getOS = function () {
                return this.parsedResult.os ? this.parsedResult.os : this.parseOS();
              }),
              (c.parseOS = function () {
                var e = this;
                this.parsedResult.os = {};
                var c = d.default.find(i.default, function (c) {
                  if ("function" == typeof c.test) return c.test(e);
                  if (c.test instanceof Array)
                    return c.test.some(function (c) {
                      return e.test(c);
                    });
                  throw new Error("Browser's test function is not valid");
                });
                return (c && (this.parsedResult.os = c.describe(this.getUA())), this.parsedResult.os);
              }),
              (c.getOSName = function (e) {
                var c = this.getOS().name;
                return e ? String(c).toLowerCase() || "" : c || "";
              }),
              (c.getOSVersion = function () {
                return this.getOS().version;
              }),
              (c.getPlatform = function () {
                return this.parsedResult.platform ? this.parsedResult.platform : this.parsePlatform();
              }),
              (c.getPlatformType = function (e) {
                void 0 === e && (e = !1);
                var c = this.getPlatform().type;
                return e ? String(c).toLowerCase() || "" : c || "";
              }),
              (c.parsePlatform = function () {
                var e = this;
                this.parsedResult.platform = {};
                var c = d.default.find(s.default, function (c) {
                  if ("function" == typeof c.test) return c.test(e);
                  if (c.test instanceof Array)
                    return c.test.some(function (c) {
                      return e.test(c);
                    });
                  throw new Error("Browser's test function is not valid");
                });
                return (c && (this.parsedResult.platform = c.describe(this.getUA())), this.parsedResult.platform);
              }),
              (c.getEngine = function () {
                return this.parsedResult.engine ? this.parsedResult.engine : this.parseEngine();
              }),
              (c.getEngineName = function (e) {
                return e ? String(this.getEngine().name).toLowerCase() || "" : this.getEngine().name || "";
              }),
              (c.parseEngine = function () {
                var e = this;
                this.parsedResult.engine = {};
                var c = d.default.find(a.default, function (c) {
                  if ("function" == typeof c.test) return c.test(e);
                  if (c.test instanceof Array)
                    return c.test.some(function (c) {
                      return e.test(c);
                    });
                  throw new Error("Browser's test function is not valid");
                });
                return (c && (this.parsedResult.engine = c.describe(this.getUA())), this.parsedResult.engine);
              }),
              (c.parse = function () {
                return (this.parseBrowser(), this.parseOS(), this.parsePlatform(), this.parseEngine(), this);
              }),
              (c.getResult = function () {
                return d.default.assign({}, this.parsedResult);
              }),
              (c.satisfies = function (e) {
                var c = this,
                  t = {},
                  f = 0,
                  i = {},
                  s = 0;
                if (
                  (Object.keys(e).forEach(function (c) {
                    var a = e[c];
                    "string" == typeof a ? ((i[c] = a), (s += 1)) : "object" == typeof a && ((t[c] = a), (f += 1));
                  }),
                  f > 0)
                ) {
                  var a = Object.keys(t),
                    u = d.default.find(a, function (e) {
                      return c.isOS(e);
                    });
                  if (u) {
                    var r = this.satisfies(t[u]);
                    if (void 0 !== r) return r;
                  }
                  var n = d.default.find(a, function (e) {
                    return c.isPlatform(e);
                  });
                  if (n) {
                    var o = this.satisfies(t[n]);
                    if (void 0 !== o) return o;
                  }
                }
                if (s > 0) {
                  var l = Object.keys(i),
                    h = d.default.find(l, function (e) {
                      return c.isBrowser(e, !0);
                    });
                  if (void 0 !== h) return this.compareVersion(i[h]);
                }
              }),
              (c.isBrowser = function (e, c) {
                void 0 === c && (c = !1);
                var t = this.getBrowserName().toLowerCase(),
                  f = e.toLowerCase(),
                  i = d.default.getBrowserTypeByAlias(f);
                return (c && i && (f = i.toLowerCase()), f === t);
              }),
              (c.compareVersion = function (e) {
                var c = [0],
                  t = e,
                  f = !1,
                  i = this.getBrowserVersion();
                if ("string" == typeof i)
                  return (
                    ">" === e[0] || "<" === e[0]
                      ? ((t = e.substr(1)),
                        "=" === e[1] ? ((f = !0), (t = e.substr(2))) : (c = []),
                        ">" === e[0] ? c.push(1) : c.push(-1))
                      : "=" === e[0]
                        ? (t = e.substr(1))
                        : "~" === e[0] && ((f = !0), (t = e.substr(1))),
                    c.indexOf(d.default.compareVersions(i, t, f)) > -1
                  );
              }),
              (c.isOS = function (e) {
                return this.getOSName(!0) === String(e).toLowerCase();
              }),
              (c.isPlatform = function (e) {
                return this.getPlatformType(!0) === String(e).toLowerCase();
              }),
              (c.isEngine = function (e) {
                return this.getEngineName(!0) === String(e).toLowerCase();
              }),
              (c.is = function (e, c) {
                return (void 0 === c && (c = !1), this.isBrowser(e, c) || this.isOS(e) || this.isPlatform(e));
              }),
              (c.some = function (e) {
                var c = this;
                return (
                  void 0 === e && (e = []),
                  e.some(function (e) {
                    return c.is(e);
                  })
                );
              }),
              e
            );
          })();
          ((c.default = r), (e.exports = c.default));
        }