/**
 * Module ID: 8
 * Category: modules
 * Size: 696 bytes
 * Extracted from Tornado Cash UI bundle
 */

8: function (e) {
            if (!M(e)) throw new Error('The parameter "' + e + '" must be a valid HEX string.');
            for (
              var c = "",
                code = 0,
                t = (e = (e = (e = (e = (e = e.replace(/^0x/i, "")).replace(/^(?:00)*/, ""))
                  .split("")
                  .reverse()
                  .join("")).replace(/^(?:00)*/, ""))
                  .split("")
                  .reverse()
                  .join("")).length,
                i = 0;
              i < t;
              i += 2
            )
              ((code = parseInt(e.substr(i, 2), 16)), (c += String.fromCharCode(code)));
            return r.decode(c);
          }