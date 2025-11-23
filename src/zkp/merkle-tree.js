// Merkle Tree Implementation

MerkleTree = c.simpleHash = c.PartialMerkleTree = void 0));
      const d = f(t(1183));
      Object.defineProperty(c, "MerkleTree", {
        enumerable: !0,
        get: function () {
          return d.default;
        },
      });
      var r = t(1184);
      Object.defineProperty(c, "PartialMerkleTree", {
        enumerable: !0,
        get: function () {
          return r.PartialMerkleTree;
        },
      });
      var n = t(375);
      (Object.defineProperty(c, "simpleHash", {
        enumerable: !0,
        get: function () {
          return n.simpleHash;
        },
      }),
        (c.default = d.default));
    },
    function (e, c, t) {
      (function (e) {
        !(function (e, c) {
          "use strict";
          function f(e, c) {
            if (!e) throw new Error(c || "Assertion failed");
          }
          function d(e, c) {
            e.super_ = c;
            var t = function () {};
            ((t.prototype = c.prototype), (e.prototype = new t()), (e.prototype.constructor = e));
          }
          function r(e, base, c) {
            if (r.isBN(e)) return e;
            ((this.negative = 0),
              (this.words = null),
              (this.length = 0),
              (this.red = null),
              null !== e &&
                (("le" !== base && "be" !== base) || ((c = base), (base = 10)),
                this._init(e || 0, base || 10, c || "be")));
          }
          var n;
          ("object" == typeof e ? (e.exports = r) : (c.BN = r), (r.BN = r), (r.wordSize = 26));
          try {
            n = t(1221).Buffer;
          } catch (e) {}
          function o(e, c, t) {
            for (var f = 0, d = Math.min(e.length, t), i = c; i < d; i++) {
              var r = e.charCodeAt(i) - 48;
              ((f <<= 4), (f |= r >= 49 && r <= 54 ? r - 49 + 10 : r >= 17 && r <= 22 ? r - 17 + 10 : 15 & r));
            }
            return f;
          }
          function l(e, c, t, f) {
            for (var d = 0, r = Math.min(e.length, t), i = c; i < r; i++) {
              var n = e.charCodeAt(i) - 48;
              ((d *= f), (d += n >= 49 ? n - 49 + 10 : n >= 17 ? n - 17 + 10 : n));
            }
            return d;
          }
          ((r.isBN = function (e) {
            return (
              e instanceof r ||
              (null !== e && "object" == typeof e && e.constructor.wordSize === r.wordSize && Array.isArray(e.words))
            );
          }),
            (r.max = function (e, c) {
              return e.cmp(c) > 0 ? e : c;
            }),
            (r.min = function (e, c) {
              return e.cmp(c) < 0 ? e : c;
            }),
            (r.prototype._init = function (e, base, c) {
              if ("number" == typeof e) return this._initNumber(e, base, c);
              if ("object" == typeof e) return this._initArray(e, base, c);
              ("hex" === base && (base = 16), f(base === (0 | base) && base >= 2 && base <= 36));
              var t = 0;
              ("-" === (e = e.toString().replace(/\s+/g, ""))[0] && t++,
                16 === base ? this._parseHex(e, t) : this._parseBase(e, base, t),
                "-" === e[0] && (this.negative = 1),
                this.strip(),
                "le" === c && this._initArray(this.toArray(), base, c));
            }),
            (r.prototype._initNumber = function (e, base, c) {
              (e < 0 && ((this.negative = 1), (e = -e)),
                e < 67108864
                  ? ((this.words = [67108863 & e]), (this.length = 1))
                  : e < 4503599627370496
                    ? ((this.words = [67108863 & e, (e / 67108864) & 67108863]), (this.length = 2))
                    : (f(e < 9007199254740992),
                      (this.words = [67108863 & e, (e / 67108864) & 67108863, 1]),
                      (this.length = 3)),
                "le" === c && this._initArray(this.toArray(), base, c));
            }),
            (r.prototype._initArray = function (e, base, c) {
              if ((f("number" == typeof e.length), e.length <= 0)) return ((this.words = [0]), (this.length = 1), this);
              ((this.length = Math.ceil(e.length / 3)), (this.words = new Array(this.length)));
              for (var i = 0; i < this.length; i++) this.words[i] = 0;
              var t,
                d,
                r = 0;
              if ("be" === c)
                for (i = e.length - 1, t = 0; i >= 0; i -= 3)
                  ((d = e[i] | (e[i - 1] << 8) | (e[i - 2] << 16)),
                    (this.words[t] |= (d << r) & 67108863),
                    (this.words[t + 1] = (d >>> (26 - r)) & 67108863),
                    (r += 24) >= 26 && ((r -= 26), t++));
              else if ("le" === c)
                for (i = 0, t = 0; i < e.length; i += 3)
                  ((d = e[i] | (e[i + 1] << 8) | (e[i + 2] << 16)),
                    (this.words[t] |= (d << r) & 67108863),
                    (this.words[t + 1] = (d >>> (26 - r)) & 67108863),
                    (r += 24) >= 26 && ((r -= 26), t++));
              return this.strip();
            }),
            (r.prototype._parseHex = function (e, c) {
              ((this.length = Math.ceil((e.length - c) / 6)), (this.words = new Array(this.length)));
              for (var i = 0; i < this.length; i++) this.words[i] = 0;
              var t,
                f,
                d = 0;
              for (i = e.length - 6, t = 0; i >= c; i -= 6)
                ((f = o(e, i, i + 6)),
                  (this.words[t] |= (f << d) & 67108863),
                  (this.words[t + 1] |= (f >>> (26 - d)) & 4194303),
                  (d += 24) >= 26 && ((d -= 26), t++));
              (i + 6 !== c &&
                ((f = o(e, c, i + 6)),
                (this.words[t] |= (f << d) & 67108863),
                (this.words[t + 1] |= (f >>> (26 - d)) & 4194303)),
                this.strip());
            }),
            (r.prototype._parseBase = function (e, base, c) {
              ((this.words = [0]), (this.length = 1));
              for (var t = 0, f = 1; f <= 67108863; f *= base) t++;
              (t--, (f = (f / base) | 0));
              for (var d = e.length - c, r = d % t, n = Math.min(d, d - r) + c, o = 0, i = c; i < n; i += t)
                ((o = l(e, i, i + t, base)),
                  this.imuln(f),
                  this.words[0] + o < 67108864 ? (this.words[0] += o) : this._iaddn(o));
              if (0 !== r) {
                var h = 1;
                for (o = l(e, i, e.length, base), i = 0; i < r; i++) h *= base;
                (this.imuln(h), this.words[0] + o < 67108864 ? (this.words[0] += o) : this._iaddn(o));
              }
            }),
            (r.prototype.copy = function (e) {
              e.words = new Array(this.length);
              for (var i = 0; i < this.length; i++) e.words[i] = this.words[i];
              ((e.length = this.length), (e.negative = this.negative), (e.red = this.red));
            }),
            (r.prototype.clone = function () {
              var e = new r(null);
              return (this.copy(e), e);
            }),
            (r.prototype._expand = function (e) {
              for (; this.length < e; ) this.words[this.length++] = 0;
              return this;
            }),
            (r.prototype.strip = function () {
              for (; this.length > 1 && 0 === this.words[this.length - 1]; ) this.length--;
              return this._normSign();
            }),
            (r.prototype._normSign = function () {
              return (1 === this.length && 0 === this.words[0] && (this.negative = 0), this);
            }),
            (r.prototype.inspect = function () {
              return (this.red ? "<BN-R: " : "<BN: ") + this.toString(16) + ">";
            }));
          var h = [
              "",
              "0",
              "00",
              "000",
              "0000",
              "00000",
              "000000",
              "0000000",
              "00000000",
              "000000000",
              "0000000000",
              "00000000000",
              "000000000000",
              "0000000000000",
              "00000000000000",
              "000000000000000",
              "0000000000000000",
              "00000000000000000",
              "000000000000000000",
              "0000000000000000000",
              "00000000000000000000",
              "000000000000000000000",
              "0000000000000000000000",
              "00000000000000000000000",
              "000000000000000000000000",
              "0000000000000000000000000",
            ],
            x = [
              0, 0, 25, 16, 12, 11, 10, 9, 8, 8, 7, 7, 7, 7, 6, 6, 6, 6, 6, 6, 6, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5,
              5, 5, 5,
            ],
            m = [
              0, 0, 33554432, 43046721, 16777216, 48828125, 60466176, 40353607, 16777216, 43046721, 1e7, 19487171,
              35831808, 62748517, 7529536, 11390625, 16777216, 24137569, 34012224, 47045881, 64e6, 4084101, 5153632,
              6436343, 7962624, 9765625, 11881376, 14348907, 17210368, 20511149, 243e5, 28629151, 33554432, 39135393,
              45435424, 52521875, 60466176,
            ];
          function y(e, c, t) {
            t.negative = c.negative ^ e.negative;
            var f = (e.length + c.length) | 0;
            ((t.length = f), (f = (f - 1) | 0));
            var a = 0 | e.words[0],
              b = 0 | c.words[0],
              d = a * b,
              r = 67108863 & d,
              n = (d / 67108864) | 0;
            t.words[0] = r;
            for (var o = 1; o < f; o++) {
              for (
                var l = n >>> 26, h = 67108863 & n, x = Math.min(o, c.length - 1), m = Math.max(0, o - e.length + 1);
                m <= x;
                m++
              ) {
                var i = (o - m) | 0;
                ((l += ((d = (a = 0 | e.words[i]) * (b = 0 | c.words[m]) + h) / 67108864) | 0), (h = 67108863 & d));
              }
              ((t.words[o] = 0 | h), (n = 0 | l));
            }
            return (0 !== n ? (t.words[o] = 0 | n) : t.length--, t.strip());
          }
          ((r.prototype.toString = function (base, e) {
            var c;
            if (((e = 0 | e || 1), 16 === (base = base || 10) || "hex" === base)) {
              c = "";
              for (var t = 0, d = 0, i = 0; i < this.length; i++) {
                var r = this.words[i],
                  n = (16777215 & ((r << t) | d)).toString(16);
                ((c =
                  0 !== (d = (r >>> (24 - t)) & 16777215) || i !== this.length - 1 ? h[6 - n.length] + n + c : n + c),
                  (t += 2) >= 26 && ((t -= 26), i--));
              }
              for (0 !== d && (c = d.toString(16) + c); c.length % e != 0; ) c = "0" + c;
              return (0 !== this.negative && (c = "-" + c), c);
            }
            if (base === (0 | base) && base >= 2 && base <= 36) {
              var o = x[base],
                l = m[base];
              c = "";
              var y = this.clone();
              for (y.negative = 0; !y.isZero(); ) {
                var v = y.modn(l).toString(base);
                c = (y = y.idivn(l)).isZero() ? v + c : h[o - v.length] + v + c;
              }
              for (this.isZero() && (c = "0" + c); c.length % e != 0; ) c = "0" + c;
              return (0 !== this.negative && (c = "-" + c), c);
            }
            f(!1, "Base should be between 2 and 36");
          }),
            (r.prototype.toNumber = function () {
              var e = this.words[0];
              return (
                2 === this.length
                  ? (e += 67108864 * this.words[1])
                  : 3 === this.length && 1 === this.words[2]
                    ? (e += 4503599627370496 + 67108864 * this.words[1])
                    : this.length > 2 && f(!1, "Number can only safely store up to 53 bits"),
                0 !== this.negative ? -e : e
              );
            }),
            (r.prototype.toJSON = function () {
              return this.toString(16);
            }),
            (r.prototype.toBuffer = function (e, c) {
              return (f(void 0 !== n), this.toArrayLike(n, e, c));
            }),
            (r.prototype.toArray = function (e, c) {
              return this.toArrayLike(Array, e, c);
            }),
            (r.prototype.toArrayLike = function (e, c, t) {
              var d = this.byteLength(),
                r = t || Math.max(1, d);
              (f(d <= r, "byte array longer than desired length"),
                f(r > 0, "Requested array length <= 0"),
                this.strip());
              var b,
                i,
                n = "le" === c,
                o = new e(r),
                q = this.clone();
              if (n) {
                for (i = 0; !q.isZero(); i++) ((b = q.andln(255)), q.iushrn(8), (o[i] = b));
                for (; i < r; i++) o[i] = 0;
              } else {
                for (i = 0; i < r - d; i++) o[i] = 0;
                for (i = 0; !q.isZero(); i++) ((b = q.andln(255)), q.iushrn(8), (o[r - i - 1] = b));
              }
              return o;
            }),
            Math.clz32
              ? (r.prototype._countBits = function (e) {
                  return 32 - Math.clz32(e);
                })
              : (r.prototype._countBits = function (e) {
                  var c = e,
                    t = 0;
                  return (
                    c >= 4096 && ((t += 13), (c >>>= 13)),
                    c >= 64 && ((t += 7), (c >>>= 7)),
                    c >= 8 && ((t += 4), (c >>>= 4)),
                    c >= 2 && ((t += 2), (c >>>= 2)),
                    t + c
                  );
                }),
            (r.prototype._zeroBits = function (e) {
              if (0 === e) return 26;
              var c = e,
                t = 0;
              return (
                0 == (8191 & c) && ((t += 13), (c >>>= 13)),
                0 == (127 & c) && ((t += 7), (c >>>= 7)),
                0 == (15 & c) && ((t += 4), (c >>>= 4)),
                0 == (3 & c) && ((t += 2), (c >>>= 2)),
                0 == (1 & c) && t++,
                t
              );
            }),
            (r.prototype.bitLength = function () {
              var e = this.words[this.length - 1],
                c = this._countBits(e);
              return 26 * (this.length - 1) + c;
            }),
            (r.prototype.zeroBits = function () {
              if (this.isZero()) return 0;
              for (var e = 0, i = 0; i < this.length; i++) {
                var b = this._zeroBits(this.words[i]);
                if (((e += b), 26 !== b)) break;
              }
              return e;
            }),
            (r.prototype.byteLength = function () {
              return Math.ceil(this.bitLength() / 8);
            }),
            (r.prototype.toTwos = function (e) {
              return 0 !== this.negative ? this.abs().inotn(e).iaddn(1) : this.clone();
            }),
            (r.prototype.fromTwos = function (e) {
              return this.testn(e - 1) ? this.notn(e).iaddn(1).ineg() : this.clone();
            }),
            (r.prototype.isNeg = function () {
              return 0 !== this.negative;
            }),
            (r.prototype.neg = function () {
              return this.clone().ineg();
            }),
            (r.prototype.ineg = function () {
              return (this.isZero() || (this.negative ^= 1), this);
            }),
            (r.prototype.iuor = function (e) {
              for (; this.length < e.length; ) this.words[this.length++] = 0;
              for (var i = 0; i < e.length; i++) this.words[i] = this.words[i] | e.words[i];
              return this.strip();
            }),
            (r.prototype.ior = function (e) {
              return (f(0 == (this.negative | e.negative)), this.iuor(e));
            }),
            (r.prototype.or = function (e) {
              return this.length > e.length ? this.clone().ior(e) : e.clone().ior(this);
            }),
            (r.prototype.uor = function (e) {
              return this.length > e.length ? this.clone().iuor(e) : e.clone().iuor(this);
            }),
            (r.prototype.iuand = function (e) {
              var b;
              b = this.length > e.length ? e : this;
              for (var i = 0; i < b.length; i++) this.words[i] = this.words[i] & e.words[i];
              return ((this.length = b.length), this.strip());
            }),
            (r.prototype.iand = function (e) {
              return (f(0 == (this.negative | e.negative)), this.iuand(e));
            }),
            (r.prototype.and = function (e) {
              return this.length > e.length ? this.clone().iand(e) : e.clone().iand(this);
            }),
            (r.prototype.uand = function (e) {
              return this.length > e.length ? this.clone().iuand(e) : e.clone().iuand(this);
            }),
            (r.prototype.iuxor = function (e) {
              var a, b;
              this.length > e.length ? ((a = this), (b = e)) : ((a = e), (b = this));
              for (var i = 0; i < b.length; i++) this.words[i] = a.words[i] ^ b.words[i];
              if (this !== a) for (; i < a.length; i++) this.words[i] = a.words[i];
              return ((this.length = a.length), this.strip());
            }),
            (r.prototype.ixor = function (e) {
              return (f(0 == (this.negative | e.negative)), this.iuxor(e));
            }),
            (r.prototype.xor = function (e) {
              return this.length > e.length ? this.clone().ixor(e) : e.clone().ixor(this);
            }),
            (r.prototype.uxor = function (e) {
              return this.length > e.length ? this.clone().iuxor(e) : e.clone().iuxor(this);
            }),
            (r.prototype.inotn = function (e) {
              f("number" == typeof e && e >= 0);
              var c = 0 | Math.ceil(e / 26),
                t = e % 26;
              (this._expand(c), t > 0 && c--);
              for (var i = 0; i < c; i++) this.words[i] = 67108863 & ~this.words[i];
              return (t > 0 && (this.words[i] = ~this.words[i] & (67108863 >> (26 - t))), this.strip());
            }),
            (r.prototype.notn = function (e) {
              return this.clone().inotn(e);
            }),
            (r.prototype.setn = function (e, c) {
              f("number" == typeof e && e >= 0);
              var t = (e / 26) | 0,
                d = e % 26;
              return (
                this._expand(t + 1),
                (this.words[t] = c ? this.words[t] | (1 << d) : this.words[t] & ~(1 << d)),
                this.strip()
              );
            }),
            (r.prototype.iadd = function (e) {
              var c, a, b;
              if (0 !== this.negative && 0 === e.negative)
                return ((this.negative = 0), (c = this.isub(e)), (this.negative ^= 1), this._normSign());
              if (0 === this.negative && 0 !== e.negative)
                return ((e.negative = 0), (c = this.isub(e)), (e.negative = 1), c._normSign());
              this.length > e.length ? ((a = this), (b = e)) : ((a = e), (b = this));
              for (var t = 0, i = 0; i < b.length; i++)
                ((c = (0 | a.words[i]) + (0 | b.words[i]) + t), (this.words[i] = 67108863 & c), (t = c >>> 26));
              for (; 0 !== t && i < a.length; i++)
                ((c = (0 | a.words[i]) + t), (this.words[i] = 67108863 & c), (t = c >>> 26));
              if (((this.length = a.length), 0 !== t)) ((this.words[this.length] = t), this.length++);
              else if (a !== this) for (; i < a.length; i++) this.words[i] = a.words[i];
              return this;
            }),
            (r.prototype.add = function (e) {
              var c;
              return 0 !== e.negative && 0 === this.negative
                ? ((e.negative = 0), (c = this.sub(e)), (e.negative ^= 1), c)
                : 0 === e.negative 