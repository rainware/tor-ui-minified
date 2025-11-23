/**
 * Module ID: 95
 * Category: modules
 * Size: 2444 bytes
 * Extracted from Tornado Cash UI bundle
 */

95: function (e, c, t) {
          "use strict";
          ((c.__esModule = !0), (c.default = void 0));
          var f,
            i = (f = t(17)) && f.__esModule ? f : { default: f },
            s = t(18),
            a = [
              {
                test: function (e) {
                  return "microsoft edge" === e.getBrowserName(!0);
                },
                describe: function (e) {
                  if (/\sedg\//i.test(e)) return { name: s.ENGINE_MAP.Blink };
                  var c = i.default.getFirstMatch(/edge\/(\d+(\.?_?\d+)+)/i, e);
                  return { name: s.ENGINE_MAP.EdgeHTML, version: c };
                },
              },
              {
                test: [/trident/i],
                describe: function (e) {
                  var c = { name: s.ENGINE_MAP.Trident },
                    t = i.default.getFirstMatch(/trident\/(\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: function (e) {
                  return e.test(/presto/i);
                },
                describe: function (e) {
                  var c = { name: s.ENGINE_MAP.Presto },
                    t = i.default.getFirstMatch(/presto\/(\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: function (e) {
                  var c = e.test(/gecko/i),
                    t = e.test(/like gecko/i);
                  return c && !t;
                },
                describe: function (e) {
                  var c = { name: s.ENGINE_MAP.Gecko },
                    t = i.default.getFirstMatch(/gecko\/(\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
              {
                test: [/(apple)?webkit\/537\.36/i],
                describe: function () {
                  return { name: s.ENGINE_MAP.Blink };
                },
              },
              {
                test: [/(apple)?webkit/i],
                describe: function (e) {
                  var c = { name: s.ENGINE_MAP.WebKit },
                    t = i.default.getFirstMatch(/webkit\/(\d+(\.?_?\d+)+)/i, e);
                  return (t && (c.version = t), c);
                },
              },
            ];
          ((c.default = a), (e.exports = c.default));
        }