// MiMC Sponge Hash

mimc", 91)));
        }
        getIV(e) {
          const c = this.F;
          void 0 === e && (e = "mimc");
          const t = d.ethers.utils.keccak256(d.ethers.utils.toUtf8Bytes(e + "_iv")),
            r = f.b.e(t);
          return f.b.mod(r, c.p);
        }
        getConstants(e, c) {
          const t = this.F;
          (void 0 === e && (e = "mimc"), void 0 === c && (c = 91));
          const f = new Array(c);
          let r = d.ethers.utils.keccak256(d.ethers.utils.toUtf8Bytes("mimc"));
          for (let i = 1; i < c; i++) ((r = d.ethers.utils.keccak256(r)), (f[i] = t.e(r)));
          return ((f[0] = t.e(0)), f);
        }
        hash(e, c) {
          const t = this.F,
            f = t.e(e),
            d = t.e(c);
          let r;
          for (let i = 0; i < 91; i++) {
            const e = this.cts[i],
              c = 0 == i ? t.add(f, d) : t.add(t.add(r, d), e),
              n = t.square(c),
              o = t.square(n);
            r = t.mul(t.mul(o, n), c);
          }
          return t.add(r, d);
        }
        multiHash(e, c) {
          const t = this.F;
          let f;
          f = void 0 === c ? t.zero : t.e(c);
          for (let i = 0; i < e.length; i++) f = t.add(t.add(f, t.e(e[i])), this.hash(t.e(e[i]), f));
          return f;
        }
      }
    },
    function (e, c, t) {
      "use strict";
      t.d(c, "a", function () {
        return f;
      });
      const f = "ethers/5.6.1";
    },
    function (e, c, t) {
      "use strict";
      t.d(c, "a", function () {
        return n;
      });
      var f = t(18),
        d = t(40);
      const r = "mimcsponge";
      async function n() {
        const e = await Object(f.c)("bn128", !0);
        return new o(e.Fr);
      }
      class o {
        constructor(e) {
          ((this.F = e), (this.cts = this.getConstants(r, 220)));
        }
        getIV(e) {
          const c = this.F;
          void 0 === e && (e = r);
          const t = d.ethers.utils.keccak256(d.ethers.utils.toUtf8Bytes(e + "_iv"));
          return f.b.e(t).mod(c.p);
        }
        getConstants(e, c) {
          const t = this.F;
          (void 0 === e && (e = r), void 0 === c && (c = 220));
          const f = new Array(c);
          let n = d.ethers.utils.keccak256(d.ethers.utils.toUtf8Bytes(r));
          for (let i = 1; i < c; i++) ((n = d.ethers.utils.keccak256(n)), (f[i] = t.e(n)));
          return ((f[0] = t.e(0)), (f[f.length - 1] = t.e(0)), f);
        }
        hash(e, c, t) {
          const f = this.F;
          let d = f.e(e),
            r = f.e(c);
          const n = f.e(t);
          for (let i = 0; i < 220; i++) {
            const e = this.cts[i],
              c = 0 == i ? f.add(d, n) : f.add(f.add(d, n), e),
              t = f.square(c),
              o = f.square(t),
              l = f.mul(o, c),
              h = f.e(r);
            i < 219 ? ((r = d), (d = f.add(h, l))) : (r = f.add(h, l));
          }
          return { xL: d, xR: r };
        }
        multiHash(e, c, t) {
          const f = this.F;
          (void 0 === t && (t = 1), void 0 === c && (c = f.zero));
          let d = f.zero,
            r = f.zero;
          for (let i = 0; i < e.length; i++) {
            d = f.add(d, f.e(e[i]));
            const t = this.hash(d, r, c);
            ((d = t.xL), (r = t.xR));
          }
          let n = [d];
          for (let i = 1; i < t; i++) {
            const e = this.hash(d, r, c);
            ((d = e.xL), (r = e.xR), n.push(d));
          }
          return 1 == t ? n[0] : n;
        }
      }
    },
    ,
    function (e, c, t) {
      "use strict";
      function f(e) {
        if (Array.isArray(e)) return e;
      }
      t.d(c, "a", function () {
        return f;
      });
    },
    function (e, c, t) {
      "use strict";
      function f() {
        throw new TypeError(
          "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
        );
      }
      t.d(c, "a", function () {
        return f;
      });
    },
    function (e, c, t) {
      "use strict";
      (t.d(c, "c", function () {
        return r;
      }),
        t.d(c, "a", function () {
          return n;
        }),
        t.d(c, "b", function () {
          return o;
        }));
      var f = t(12),
        d = t(29);
      function r(e, c) {
        var t = c,
          r = [];
        return (
          e.definitions.forEach(function (e) {
            if ("OperationDefinition" === e.kind) throw new d.a(42);
            "FragmentDefinition" === e.kind && r.push(e);
          }),
          void 0 === t && (Object(d.b)(1 === r.length, 43), (t = r[0].name.value)),
          Object(f.a)(Object(f.a)({}, e), {
            definitions: Object(f.f)(
              [
                {
                  kind: "OperationDefinition",
                  operation: "query",
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [{ kind: "FragmentSpread", name: { kind: "Name", value: t } }],
                  },
                },
              ],
              e.definitions,
            ),
          })
        );
      }
      function n(e) {
        void 0 === e && (e = []);
        var c = {};
        return (
          e.forEach(function (e) {
            c[e.name.value] = e;
          }),
          c
        );
      }
      function o(e, c) {
        switch (e.kind) {
          case "InlineFragment":
            return e;
          case "FragmentSpread":
            var t = c && c[e.name.value];
            return (Object(d.b)(t, 44), t);
          default:
            return null;
        }
      }
    },
    function (e, c, t) {
      "use strict";
      function f(e) {
        var c = e.split(/\r\n|[\n\r]/g),
          t = (function (e) {
            for (var c, t = !0, f = !0, d = 0, r = null, i = 0; i < e.length; ++i)
              switch (e.charCodeAt(i)) {
                case 13:
                  10 === e.charCodeAt(i + 1) && ++i;
                case 10:
                  ((t = !1), (f = !0), (d = 0));
                  break;
                case 9:
                case 32:
                  ++d;
                  break;
                default:
                  (f && !t && (null === r || d < r) && (r = d), (f = !1));
              }
            return null !== (c = r) && void 0 !== c ? c : 0;
          })(e);
        if (0 !== t) for (var i = 1; i < c.length; i++) c[i] = c[i].slice(t);
        for (var f = 0; f < c.length && d(c[f]); ) ++f;
        for (var r = c.length; r > f && d(c[r - 1]); ) --r;
        return c.slice(f, r).join("\n");
      }
      function d(e) {
        for (var i = 0; i < e.length; ++i) if (" " !== e[i] && "\t" !== e[i]) return !1;
        return !0;
      }
      function r(e) {
        var c = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
          t = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          f = -1 === e.indexOf("\n"),
          d = " " === e[0] || "\t" === e[0],
          r = '"' === e[e.length - 1],
          n = "\\" === e[e.length - 1],
          o = !f || r || n || t,
          l = "";
        return (
          !o || (f && d) || (l += "\n" + c),
          (l += c ? e.replace(/\n/g, "\n" + c) : e),
          o && (l += "\n"),
          '"""' + l.replace(/"""/g, '\\"""') + '"""'
        );
      }
      (t.d(c, "a", function () {
        return f;
      }),
        t.d(c, "b", function () {
          return r;
        }));
    },
    function (e, c, t) {
      ((e.exports.buildBn128 = t(925)), (e.exports.buildBls12381 = t(930)));
    },
    function (e, c, t) {
      ((e.exports.ModuleBuilder = t(527)), (e.exports.ModuleBuilderWat = t(933)), (e.exports.buildProtoboard = t(936)));
    },
    function (e, c, t) {
      "use strict";
      t.d(c, "a", function () {
        return f;
      });
      const f = "bignumber/5.6.0";
    },
    function (e, c, t) {
      "use strict";
      t.d(c, "a", function () {
        return f;
      });
      const f = "hash/5.6.0";
    },
    function (e, c, t) {
      "use strict";
      t.d(c, "a", function () {
        return f;
      });
      const f = "json-wallets/5.6.0";
    },
    function (e, c, t) {
      "use strict";
      function f(e) {
        if ("undefined" != typeof Symbol && Symbol.iterator in Object(e)) return Array.from(e);
      }
      t.d(c, "a", function () {
        return f;
      });
    },
    ,
    ,
    function (e, c, t) {
      var f = t(1366),
        d = t(1367),
        r = t(1368),
        n = Math.ceil,
        o = Math.max;
      e.exports = function (e, c, t) {
        c = (t ? d(e, c, t) : void 0 === c) ? 1 : o(r(c), 0);
        var l = null == e ? 0 : e.length;
        if (!l || c < 1) return [];
        for (var h = 0, x = 0, m = Array(n(l / c)); h < l; ) m[x++] = f(e, h, (h += c));
        return m;
      };
    },
    ,
    function (e, c, t) {
      e.exports = t(1477);
    },
    ,
    function (e, c, t) {
      "use strict";
      (t.d(c, "a", function () {
        return x.a;
      }),
        t.d(c, "b", function () {
          return v.a;
        }));
      var f = {};
      (t.r(f),
        t.d(f, "createCode", function () {
          return l;
        }),
        t.d(f, "abi", function () {
          return h;
        }));
      var d = {};
      (t.r(d),
        t.d(d, "createCode", function () {
          return m;
        }),
        t.d(d, "abi", function () {
          return y;
        }));
      var r = {};
      (t.r(r),
        t.d(r, "createCode", function () {
          return k;
        }),
        t.d(r, "generateABI", function () {
          return I;
        }));
      (t(197), t(528));
      var n = t(40),
        main = t(18);
      class o {
        constructor() {
          ((this.code = []), (this.labels = {}), (this.pendingLabels = {}));
        }
        createTxData() {
          let e;
          const c = Object.keys(this.pendingLabels);
          if (c.length > 0) throw new Error("Lables not defined: " + c.join(", "));
          let t = 0,
            f = -1;
          for (; f != t; )
            ((t = f),
              (e = new o()),
              e.codesize(),
              e.push(t),
              e.push(0),
              e.codecopy(),
              e.push(this.code.length),
              e.push(0),
              e.return(),
              (f = e.code.length));
          return n.ethers.utils.hexlify(e.code.concat(this.code));
        }
        stop() {
          this.code.push(0);
        }
        add() {
          this.code.push(1);
        }
        mul() {
          this.code.push(2);
        }
        sub() {
          this.code.push(3);
        }
        div() {
          this.code.push(4);
        }
        sdiv() {
          this.code.push(5);
        }
        mod() {
          this.code.push(6);
        }
        smod() {
          this.code.push(7);
        }
        addmod() {
          this.code.push(8);
        }
        mulmod() {
          this.code.push(9);
        }
        exp() {
          this.code.push(10);
        }
        signextend() {
          this.code.push(11);
        }
        lt() {
          this.code.push(16);
        }
        gt() {
          this.code.push(17);
        }
        slt() {
          this.code.push(18);
        }
        sgt() {
          this.code.push(19);
        }
        eq() {
          this.code.push(20);
        }
        iszero() {
          this.code.push(21);
        }
        and() {
          this.code.push(22);
        }
        or() {
          this.code.push(23);
        }
        shor() {
          this.code.push(24);
        }
        not() {
          this.code.push(25);
        }
        byte() {
          this.code.push(26);
        }
        keccak() {
          this.code.push(32);
        }
        sha3() {
          this.code.push(32);
        }
        address() {
          this.code.push(48);
        }
        balance() {
          this.code.push(49);
        }
        origin() {
          this.code.push(50);
        }
        caller() {
          this.code.push(51);
        }
        callvalue() {
          this.code.push(52);
        }
        calldataload() {
          this.code.push(53);
        }
        calldatasize() {
          this.code.push(54);
        }
        calldatacopy() {
          this.code.push(55);
        }
        codesize() {
          this.code.push(56);
        }
        codecopy() {
          this.code.push(57);
        }
        gasprice() {
          this.code.push(58);
        }
        extcodesize() {
          this.code.push(59);
        }
        extcodecopy() {
          this.code.push(60);
        }
        returndatasize() {
          this.code.push(61);
        }
        returndatacopy() {
          this.code.push(62);
        }
        blockhash() {
          this.code.push(64);
        }
        coinbase() {
          this.code.push(65);
        }
        timestamp() {
          this.code.push(66);
        }
        number() {
          this.code.push(67);
        }
        difficulty() {
          this.code.push(68);
        }
        gaslimit() {
          this.code.push(69);
        }
        pop() {
          this.code.push(80);
        }
        mload() {
          this.code.push(81);
        }
        mstore() {
          this.code.push(82);
        }
        mstore8() {
          this.code.push(83);
        }
        sload() {
          this.code.push(84);
        }
        sstore() {
          this.code.push(85);
        }
        _pushLabel(label) {
          void 0 !== this.labels[label]
            ? this.push(this.labels[label])
            : ((this.pendingLabels[label] = this.pendingLabels[label] || []),
              this.pendingLabels[label].push(this.code.length),
              this.push("0x000000"));
        }
        _fillLabel(label) {
          if (!this.pendingLabels[label]) return;
          let e = this.labels[label];
          const c = [e >> 16, (e >> 8) & 255, 255 & e];
          (this.pendingLabels[label].forEach((p) => {
            for (let i = 0; i < 3; i++) this.code[p + i + 1] = c[i];
          }),
            delete this.pendingLabels[label]);
        }
        jmp(label) {
          (void 0 !== label && this._pushLabel(label), this.code.push(86));
        }
        jmpi(label) {
          (void 0 !== label && this._pushLabel(label), this.code.push(87));
        }
        pc() {
          this.code.push(88);
        }
        msize() {
          this.code.push(89);
        }
        gas() {
          this.code.push(90);
        }
        label(e) {
          if (void 0 !== this.labels[e]) throw new Error("Label already defined");
          ((this.labels[e] = this.code.length), this.code.push(91), this._fillLabel(e));
        }
        push(data) {
          if ("string" != typeof data || "0x" != data.slice(0, 2)) {
            let e = m