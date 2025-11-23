/**
 * Module ID: 93
 * Category: modules
 * Size: 4848 bytes
 * Extracted from Tornado Cash UI bundle
 */

93: function (e, c, t) {
          "use strict";
          ((c.__esModule = !0), (c.default = void 0));
          var f,
            i = (f = t(17)) && f.__esModule ? f : { default: f },
            s = t(18),
            a = [
              {
                test: [/Roku\/DVP/],
                describe: function (e) {
                  var c = i.default.getFirstMatch(/Roku\/DVP-(\d+\.\d+)/i, e);
                  return { name: s.OS_MAP.Roku, version: c };
                },
              },
              {
                test: [/windows phone/i],
                describe: function (e) {
                  var c = i.default.getFirstMatch(/windows phone (?:os)?\s?(\d+(\.\d+)*)/i, e);
                  return { name: s.OS_MAP.WindowsPhone, version: c };
                },
              },
              {
                test: [/windows /i],
                describe: function (e) {
                  var c = i.default.getFirstMatch(/Windows ((NT|XP)( \d\d?.\d)?)/i, e),
                    t = i.default.getWindowsVersionName(c);
                  return { name: s.OS_MAP.Windows, version: c, versionName: t };
                },
              },
              {
                test: [/Macintosh(.*?) FxiOS(.*?)\//],
                describe: function (e) {
                  var c = { name: s.OS_MAP.iOS },
                    t = i.default.getSecondMatch(/(Version\/)(\d[\d.]+)/, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/macintosh/i],
                describe: function (e) {
                  var c = i.default.getFirstMatch(/mac os x (\d+(\.?_?\d+)+)/i, e).replace(/[_\s]/g, "."),
                    t = i.default.getMacOSVersionName(c),
                    f = { name: s.OS_MAP.MacOS, version: c };
                  return (t && (f.versionName = t), f);
                },
              },
              {
                test: [/(ipod|iphone|ipad)/i],
                describe: function (e) {
                  var c = i.default.getFirstMatch(/os (\d+([_\s]\d+)*) like mac os x/i, e).replace(/[_\s]/g, ".");
                  return { name: s.OS_MAP.iOS, version: c };
                },
              },
              {
                test: function (e) {
                  var c = !e.test(/like android/i),
                    t = e.test(/android/i);
                  return c && t;
                },
                describe: function (e) {
                  var c = i.default.getFirstMatch(/android[\s/-](\d+(\.\d+)*)/i, e),
                    t = i.default.getAndroidVersionName(c),
                    f = { name: s.OS_MAP.Android, version: c };
                  return (t && (f.versionName = t), f);
                },
              },
              {
                test: [/(web|hpw)[o0]s/i],
                describe: function (e) {
                  var c = i.default.getFirstMatch(/(?:web|hpw)[o0]s\/(\d+(\.\d+)*)/i, e),
                    t = { name: s.OS_MAP.WebOS };
                  return (c && c.length && (t.version = c), t);
                },
              },
              {
                test: [/blackberry|\bbb\d+/i, /rim\stablet/i],
                describe: function (e) {
                  var c =
                    i.default.getFirstMatch(/rim\stablet\sos\s(\d+(\.\d+)*)/i, e) ||
                    i.default.getFirstMatch(/blackberry\d+\/(\d+([_\s]\d+)*)/i, e) ||
                    i.default.getFirstMatch(/\bbb(\d+)/i, e);
                  return { name: s.OS_MAP.BlackBerry, version: c };
                },
              },
              {
                test: [/bada/i],
                describe: function (e) {
                  var c = i.default.getFirstMatch(/bada\/(\d+(\.\d+)*)/i, e);
                  return { name: s.OS_MAP.Bada, version: c };
                },
              },
              {
                test: [/tizen/i],
                describe: function (e) {
                  var c = i.default.getFirstMatch(/tizen[/\s](\d+(\.\d+)*)/i, e);
                  return { name: s.OS_MAP.Tizen, version: c };
                },
              },
              {
                test: [/linux/i],
                describe: function () {
                  return { name: s.OS_MAP.Linux };
                },
              },
              {
                test: [/CrOS/],
                describe: function () {
                  return { name: s.OS_MAP.ChromeOS };
                },
              },
              {
                test: [/PlayStation 4/],
                describe: function (e) {
                  var c = i.default.getFirstMatch(/PlayStation 4[/\s](\d+(\.\d+)*)/i, e);
                  return { name: s.OS_MAP.PlayStation4, version: c };
                },
              },
            ];
          ((c.default = a), (e.exports = c.default));
        }