/**
 * Module ID: 17
 * Category: modules
 * Size: 7524 bytes
 * Extracted from Tornado Cash UI bundle
 */

17: function (e, c, t) {
          "use strict";
          ((c.__esModule = !0), (c.default = void 0));
          var f = t(18),
            i = (function () {
              function e() {}
              return (
                (e.getFirstMatch = function (e, c) {
                  var t = c.match(e);
                  return (t && t.length > 0 && t[1]) || "";
                }),
                (e.getSecondMatch = function (e, c) {
                  var t = c.match(e);
                  return (t && t.length > 1 && t[2]) || "";
                }),
                (e.matchAndReturnConst = function (e, c, t) {
                  if (e.test(c)) return t;
                }),
                (e.getWindowsVersionName = function (e) {
                  switch (e) {
                    case "NT":
                      return "NT";
                    case "XP":
                      return "XP";
                    case "NT 5.0":
                      return "2000";
                    case "NT 5.1":
                      return "XP";
                    case "NT 5.2":
                      return "2003";
                    case "NT 6.0":
                      return "Vista";
                    case "NT 6.1":
                      return "7";
                    case "NT 6.2":
                      return "8";
                    case "NT 6.3":
                      return "8.1";
                    case "NT 10.0":
                      return "10";
                    default:
                      return;
                  }
                }),
                (e.getMacOSVersionName = function (e) {
                  var c = e
                    .split(".")
                    .splice(0, 2)
                    .map(function (e) {
                      return parseInt(e, 10) || 0;
                    });
                  if ((c.push(0), 10 === c[0]))
                    switch (c[1]) {
                      case 5:
                        return "Leopard";
                      case 6:
                        return "Snow Leopard";
                      case 7:
                        return "Lion";
                      case 8:
                        return "Mountain Lion";
                      case 9:
                        return "Mavericks";
                      case 10:
                        return "Yosemite";
                      case 11:
                        return "El Capitan";
                      case 12:
                        return "Sierra";
                      case 13:
                        return "High Sierra";
                      case 14:
                        return "Mojave";
                      case 15:
                        return "Catalina";
                      default:
                        return;
                    }
                }),
                (e.getAndroidVersionName = function (e) {
                  var c = e
                    .split(".")
                    .splice(0, 2)
                    .map(function (e) {
                      return parseInt(e, 10) || 0;
                    });
                  if ((c.push(0), !(1 === c[0] && c[1] < 5)))
                    return 1 === c[0] && c[1] < 6
                      ? "Cupcake"
                      : 1 === c[0] && c[1] >= 6
                        ? "Donut"
                        : 2 === c[0] && c[1] < 2
                          ? "Eclair"
                          : 2 === c[0] && 2 === c[1]
                            ? "Froyo"
                            : 2 === c[0] && c[1] > 2
                              ? "Gingerbread"
                              : 3 === c[0]
                                ? "Honeycomb"
                                : 4 === c[0] && c[1] < 1
                                  ? "Ice Cream Sandwich"
                                  : 4 === c[0] && c[1] < 4
                                    ? "Jelly Bean"
                                    : 4 === c[0] && c[1] >= 4
                                      ? "KitKat"
                                      : 5 === c[0]
                                        ? "Lollipop"
                                        : 6 === c[0]
                                          ? "Marshmallow"
                                          : 7 === c[0]
                                            ? "Nougat"
                                            : 8 === c[0]
                                              ? "Oreo"
                                              : 9 === c[0]
                                                ? "Pie"
                                                : void 0;
                }),
                (e.getVersionPrecision = function (e) {
                  return e.split(".").length;
                }),
                (e.compareVersions = function (c, t, f) {
                  void 0 === f && (f = !1);
                  var i = e.getVersionPrecision(c),
                    s = e.getVersionPrecision(t),
                    a = Math.max(i, s),
                    d = 0,
                    u = e.map([c, t], function (c) {
                      var t = a - e.getVersionPrecision(c),
                        f = c + new Array(t + 1).join(".0");
                      return e
                        .map(f.split("."), function (e) {
                          return new Array(20 - e.length).join("0") + e;
                        })
                        .reverse();
                    });
                  for (f && (d = a - Math.min(i, s)), a -= 1; a >= d; ) {
                    if (u[0][a] > u[1][a]) return 1;
                    if (u[0][a] === u[1][a]) {
                      if (a === d) return 0;
                      a -= 1;
                    } else if (u[0][a] < u[1][a]) return -1;
                  }
                }),
                (e.map = function (e, c) {
                  var t,
                    f = [];
                  if (Array.prototype.map) return Array.prototype.map.call(e, c);
                  for (t = 0; t < e.length; t += 1) f.push(c(e[t]));
                  return f;
                }),
                (e.find = function (e, c) {
                  var t, f;
                  if (Array.prototype.find) return Array.prototype.find.call(e, c);
                  for (t = 0, f = e.length; t < f; t += 1) {
                    var i = e[t];
                    if (c(i, t)) return i;
                  }
                }),
                (e.assign = function (e) {
                  for (var c, t, f = e, i = arguments.length, s = new Array(i > 1 ? i - 1 : 0), a = 1; a < i; a++)
                    s[a - 1] = arguments[a];
                  if (Object.assign) return Object.assign.apply(Object, [e].concat(s));
                  var d = function () {
                    var e = s[c];
                    "object" == typeof e &&
                      null !== e &&
                      Object.keys(e).forEach(function (c) {
                        f[c] = e[c];
                      });
                  };
                  for (c = 0, t = s.length; c < t; c += 1) d();
                  return e;
                }),
                (e.getBrowserAlias = function (e) {
                  return f.BROWSER_ALIASES_MAP[e];
                }),
                (e.getBrowserTypeByAlias = function (e) {
                  return f.BROWSER_MAP[e] || "";
                }),
                e
              );
            })();
          ((c.default = i), (e.exports = c.default));
        }