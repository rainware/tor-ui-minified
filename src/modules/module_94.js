/**
 * Module ID: 94
 * Category: modules
 * Size: 5781 bytes
 * Extracted from Tornado Cash UI bundle
 */

94: function (e, c, t) {
          "use strict";
          ((c.__esModule = !0), (c.default = void 0));
          var f,
            i = (f = t(17)) && f.__esModule ? f : { default: f },
            s = t(18),
            a = [
              {
                test: [/googlebot/i],
                describe: function () {
                  return { type: "bot", vendor: "Google" };
                },
              },
              {
                test: [/huawei/i],
                describe: function (e) {
                  var c = i.default.getFirstMatch(/(can-l01)/i, e) && "Nova",
                    t = { type: s.PLATFORMS_MAP.mobile, vendor: "Huawei" };
                  return (c && (t.model = c), t);
                },
              },
              {
                test: [/nexus\s*(?:7|8|9|10).*/i],
                describe: function () {
                  return { type: s.PLATFORMS_MAP.tablet, vendor: "Nexus" };
                },
              },
              {
                test: [/ipad/i],
                describe: function () {
                  return { type: s.PLATFORMS_MAP.tablet, vendor: "Apple", model: "iPad" };
                },
              },
              {
                test: [/Macintosh(.*?) FxiOS(.*?)\//],
                describe: function () {
                  return { type: s.PLATFORMS_MAP.tablet, vendor: "Apple", model: "iPad" };
                },
              },
              {
                test: [/kftt build/i],
                describe: function () {
                  return { type: s.PLATFORMS_MAP.tablet, vendor: "Amazon", model: "Kindle Fire HD 7" };
                },
              },
              {
                test: [/silk/i],
                describe: function () {
                  return { type: s.PLATFORMS_MAP.tablet, vendor: "Amazon" };
                },
              },
              {
                test: [/tablet(?! pc)/i],
                describe: function () {
                  return { type: s.PLATFORMS_MAP.tablet };
                },
              },
              {
                test: function (e) {
                  var c = e.test(/ipod|iphone/i),
                    t = e.test(/like (ipod|iphone)/i);
                  return c && !t;
                },
                describe: function (e) {
                  var c = i.default.getFirstMatch(/(ipod|iphone)/i, e);
                  return { type: s.PLATFORMS_MAP.mobile, vendor: "Apple", model: c };
                },
              },
              {
                test: [/nexus\s*[0-6].*/i, /galaxy nexus/i],
                describe: function () {
                  return { type: s.PLATFORMS_MAP.mobile, vendor: "Nexus" };
                },
              },
              {
                test: [/[^-]mobi/i],
                describe: function () {
                  return { type: s.PLATFORMS_MAP.mobile };
                },
              },
              {
                test: function (e) {
                  return "blackberry" === e.getBrowserName(!0);
                },
                describe: function () {
                  return { type: s.PLATFORMS_MAP.mobile, vendor: "BlackBerry" };
                },
              },
              {
                test: function (e) {
                  return "bada" === e.getBrowserName(!0);
                },
                describe: function () {
                  return { type: s.PLATFORMS_MAP.mobile };
                },
              },
              {
                test: function (e) {
                  return "windows phone" === e.getBrowserName();
                },
                describe: function () {
                  return { type: s.PLATFORMS_MAP.mobile, vendor: "Microsoft" };
                },
              },
              {
                test: function (e) {
                  var c = Number(String(e.getOSVersion()).split(".")[0]);
                  return "android" === e.getOSName(!0) && c >= 3;
                },
                describe: function () {
                  return { type: s.PLATFORMS_MAP.tablet };
                },
              },
              {
                test: function (e) {
                  return "android" === e.getOSName(!0);
                },
                describe: function () {
                  return { type: s.PLATFORMS_MAP.mobile };
                },
              },
              {
                test: function (e) {
                  return "macos" === e.getOSName(!0);
                },
                describe: function () {
                  return { type: s.PLATFORMS_MAP.desktop, vendor: "Apple" };
                },
              },
              {
                test: function (e) {
                  return "windows" === e.getOSName(!0);
                },
                describe: function () {
                  return { type: s.PLATFORMS_MAP.desktop };
                },
              },
              {
                test: function (e) {
                  return "linux" === e.getOSName(!0);
                },
                describe: function () {
                  return { type: s.PLATFORMS_MAP.desktop };
                },
              },
              {
                test: function (e) {
                  return "playstation 4" === e.getOSName(!0);
                },
                describe: function () {
                  return { type: s.PLATFORMS_MAP.tv };
                },
              },
              {
                test: function (e) {
                  return "roku" === e.getOSName(!0);
                },
                describe: function () {
                  return { type: s.PLATFORMS_MAP.tv };
                },
              },
            ];
          ((c.default = a), (e.exports = c.default));
        }