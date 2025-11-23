/**
 * Module ID: 92
 * Category: modules
 * Size: 15581 bytes
 * Extracted from Tornado Cash UI bundle
 */

92: function (e, c, t) {
          "use strict";
          ((c.__esModule = !0), (c.default = void 0));
          var f,
            i = (f = t(17)) && f.__esModule ? f : { default: f },
            s = /version\/(\d+(\.?_?\d+)+)/i,
            a = [
              {
                test: [/googlebot/i],
                describe: function (e) {
                  var c = { name: "Googlebot" },
                    t = i.default.getFirstMatch(/googlebot\/(\d+(\.\d+))/i, e) || i.default.getFirstMatch(s, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/opera/i],
                describe: function (e) {
                  var c = { name: "Opera" },
                    t = i.default.getFirstMatch(s, e) || i.default.getFirstMatch(/(?:opera)[\s/](\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/opr\/|opios/i],
                describe: function (e) {
                  var c = { name: "Opera" },
                    t = i.default.getFirstMatch(/(?:opr|opios)[\s/](\S+)/i, e) || i.default.getFirstMatch(s, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/SamsungBrowser/i],
                describe: function (e) {
                  var c = { name: "Samsung Internet for Android" },
                    t =
                      i.default.getFirstMatch(s, e) ||
                      i.default.getFirstMatch(/(?:SamsungBrowser)[\s/](\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/Whale/i],
                describe: function (e) {
                  var c = { name: "NAVER Whale Browser" },
                    t = i.default.getFirstMatch(s, e) || i.default.getFirstMatch(/(?:whale)[\s/](\d+(?:\.\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/MZBrowser/i],
                describe: function (e) {
                  var c = { name: "MZ Browser" },
                    t =
                      i.default.getFirstMatch(/(?:MZBrowser)[\s/](\d+(?:\.\d+)+)/i, e) || i.default.getFirstMatch(s, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/focus/i],
                describe: function (e) {
                  var c = { name: "Focus" },
                    t = i.default.getFirstMatch(/(?:focus)[\s/](\d+(?:\.\d+)+)/i, e) || i.default.getFirstMatch(s, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/swing/i],
                describe: function (e) {
                  var c = { name: "Swing" },
                    t = i.default.getFirstMatch(/(?:swing)[\s/](\d+(?:\.\d+)+)/i, e) || i.default.getFirstMatch(s, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/coast/i],
                describe: function (e) {
                  var c = { name: "Opera Coast" },
                    t = i.default.getFirstMatch(s, e) || i.default.getFirstMatch(/(?:coast)[\s/](\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/opt\/\d+(?:.?_?\d+)+/i],
                describe: function (e) {
                  var c = { name: "Opera Touch" },
                    t = i.default.getFirstMatch(/(?:opt)[\s/](\d+(\.?_?\d+)+)/i, e) || i.default.getFirstMatch(s, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/yabrowser/i],
                describe: function (e) {
                  var c = { name: "Yandex Browser" },
                    t =
                      i.default.getFirstMatch(/(?:yabrowser)[\s/](\d+(\.?_?\d+)+)/i, e) ||
                      i.default.getFirstMatch(s, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/ucbrowser/i],
                describe: function (e) {
                  var c = { name: "UC Browser" },
                    t =
                      i.default.getFirstMatch(s, e) ||
                      i.default.getFirstMatch(/(?:ucbrowser)[\s/](\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/Maxthon|mxios/i],
                describe: function (e) {
                  var c = { name: "Maxthon" },
                    t =
                      i.default.getFirstMatch(s, e) ||
                      i.default.getFirstMatch(/(?:Maxthon|mxios)[\s/](\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/epiphany/i],
                describe: function (e) {
                  var c = { name: "Epiphany" },
                    t =
                      i.default.getFirstMatch(s, e) || i.default.getFirstMatch(/(?:epiphany)[\s/](\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/puffin/i],
                describe: function (e) {
                  var c = { name: "Puffin" },
                    t = i.default.getFirstMatch(s, e) || i.default.getFirstMatch(/(?:puffin)[\s/](\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/sleipnir/i],
                describe: function (e) {
                  var c = { name: "Sleipnir" },
                    t =
                      i.default.getFirstMatch(s, e) || i.default.getFirstMatch(/(?:sleipnir)[\s/](\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/k-meleon/i],
                describe: function (e) {
                  var c = { name: "K-Meleon" },
                    t =
                      i.default.getFirstMatch(s, e) || i.default.getFirstMatch(/(?:k-meleon)[\s/](\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/micromessenger/i],
                describe: function (e) {
                  var c = { name: "WeChat" },
                    t =
                      i.default.getFirstMatch(/(?:micromessenger)[\s/](\d+(\.?_?\d+)+)/i, e) ||
                      i.default.getFirstMatch(s, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/qqbrowser/i],
                describe: function (e) {
                  var c = { name: /qqbrowserlite/i.test(e) ? "QQ Browser Lite" : "QQ Browser" },
                    t =
                      i.default.getFirstMatch(/(?:qqbrowserlite|qqbrowser)[/](\d+(\.?_?\d+)+)/i, e) ||
                      i.default.getFirstMatch(s, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/msie|trident/i],
                describe: function (e) {
                  var c = { name: "Internet Explorer" },
                    t = i.default.getFirstMatch(/(?:msie |rv:)(\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/\sedg\//i],
                describe: function (e) {
                  var c = { name: "Microsoft Edge" },
                    t = i.default.getFirstMatch(/\sedg\/(\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/edg([ea]|ios)/i],
                describe: function (e) {
                  var c = { name: "Microsoft Edge" },
                    t = i.default.getSecondMatch(/edg([ea]|ios)\/(\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/vivaldi/i],
                describe: function (e) {
                  var c = { name: "Vivaldi" },
                    t = i.default.getFirstMatch(/vivaldi\/(\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/seamonkey/i],
                describe: function (e) {
                  var c = { name: "SeaMonkey" },
                    t = i.default.getFirstMatch(/seamonkey\/(\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/sailfish/i],
                describe: function (e) {
                  var c = { name: "Sailfish" },
                    t = i.default.getFirstMatch(/sailfish\s?browser\/(\d+(\.\d+)?)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/silk/i],
                describe: function (e) {
                  var c = { name: "Amazon Silk" },
                    t = i.default.getFirstMatch(/silk\/(\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/phantom/i],
                describe: function (e) {
                  var c = { name: "PhantomJS" },
                    t = i.default.getFirstMatch(/phantomjs\/(\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/slimerjs/i],
                describe: function (e) {
                  var c = { name: "SlimerJS" },
                    t = i.default.getFirstMatch(/slimerjs\/(\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/blackberry|\bbb\d+/i, /rim\stablet/i],
                describe: function (e) {
                  var c = { name: "BlackBerry" },
                    t =
                      i.default.getFirstMatch(s, e) || i.default.getFirstMatch(/blackberry[\d]+\/(\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/(web|hpw)[o0]s/i],
                describe: function (e) {
                  var c = { name: "WebOS Browser" },
                    t =
                      i.default.getFirstMatch(s, e) ||
                      i.default.getFirstMatch(/w(?:eb)?[o0]sbrowser\/(\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/bada/i],
                describe: function (e) {
                  var c = { name: "Bada" },
                    t = i.default.getFirstMatch(/dolfin\/(\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/tizen/i],
                describe: function (e) {
                  var c = { name: "Tizen" },
                    t =
                      i.default.getFirstMatch(/(?:tizen\s?)?browser\/(\d+(\.?_?\d+)+)/i, e) ||
                      i.default.getFirstMatch(s, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/qupzilla/i],
                describe: function (e) {
                  var c = { name: "QupZilla" },
                    t =
                      i.default.getFirstMatch(/(?:qupzilla)[\s/](\d+(\.?_?\d+)+)/i, e) || i.default.getFirstMatch(s, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/firefox|iceweasel|fxios/i],
                describe: function (e) {
                  var c = { name: "Firefox" },
                    t = i.default.getFirstMatch(/(?:firefox|iceweasel|fxios)[\s/](\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/electron/i],
                describe: function (e) {
                  var c = { name: "Electron" },
                    t = i.default.getFirstMatch(/(?:electron)\/(\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/MiuiBrowser/i],
                describe: function (e) {
                  var c = { name: "Miui" },
                    t = i.default.getFirstMatch(/(?:MiuiBrowser)[\s/](\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/chromium/i],
                describe: function (e) {
                  var c = { name: "Chromium" },
                    t =
                      i.default.getFirstMatch(/(?:chromium)[\s/](\d+(\.?_?\d+)+)/i, e) || i.default.getFirstMatch(s, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/chrome|crios|crmo/i],
                describe: function (e) {
                  var c = { name: "Chrome" },
                    t = i.default.getFirstMatch(/(?:chrome|crios|crmo)\/(\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/GSA/i],
                describe: function (e) {
                  var c = { name: "Google Search" },
                    t = i.default.getFirstMatch(/(?:GSA)\/(\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: function (e) {
                  var c = !e.test(/like android/i),
                    t = e.test(/android/i);
                  return c && t;
                },
                describe: function (e) {
                  var c = { name: "Android Browser" },
                    t = i.default.getFirstMatch(s, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/playstation 4/i],
                describe: function (e) {
                  var c = { name: "PlayStation 4" },
                    t = i.default.getFirstMatch(s, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/safari|applewebkit/i],
                describe: function (e) {
                  var c = { name: "Safari" },
                    t = i.default.getFirstMatch(s, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/.*/i],
                describe: function (e) {
                  var c = -1 !== e.search("\\(") ? /^(.*)\/(.*)[ \t]\((.*)/ : /^(.*)\/(.*) /;
                  return { name: i.default.getFirstMatch(c, e), version: i.default.getSecondMatch(c, e) };
                },
              },
            ];
          ((c.default = a), (e.exports = c.default));
        }