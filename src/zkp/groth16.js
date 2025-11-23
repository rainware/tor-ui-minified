// ZK-SNARK Groth16 Prover

snark.js"),
        Va(t(1502), "token.js"),
        Va(t(1503), "torn.js"),
        Va(t(1520), "txHashKeeper.js"),
        Va(t(48), "txStatus.js"),
        Va(t(1521), "governance/gov.js"),
        Va(t(1522), "governance/proposal.js"),
        Va(t(1574), "governance/staking.js"));
      var za =
        Ha instanceof Function
          ? Ha
          : function () {
              return new n.a.Store(Object.assign({ strict: !1 }, Ha));
            };
      function Qa(e, c) {
        if (e.state && "function" != typeof e.state) {
          console.warn("'state' should be a method that returns an object in ".concat(c));
          var t = Object.assign({}, e.state);
          e = Object.assign({}, e, {
            state: function () {
              return t;
            },
          });
        }
        return e;
      }
      function Va(e, c) {
        e = e.default || e;
        var t = c.replace(/\.(js|mjs)$/, "").split("/"),
          f = t[t.length - 1],
          d = "store/".concat(c);
        if (
          ((e =
            "state" === f
              ? (function (e, c) {
                  if ("function" != typeof e) {
                    console.warn("".concat(c, " should export a method that returns an object"));
                    var t = Object.assign({}, e);
                    return function () {
                      return t;
                    };
                  }
                  return Qa(e, c);
                })(e, d)
              : Qa(e, d)),
          qa.includes(f))
        ) {
          var r = f;
          Ga($a(Ha, t, { isProperty: !0 }), e, r);
        } else {
          "index" === f && (t.pop(), (f = t[t.length - 1]));
          var n,
            o = $a(Ha, t),
            l = Fa(qa);
          try {
            for (l.s(); !(n = l.n()).done; ) {
              var h = n.value;
              Ga(o, e[h], h);
            }
          } catch (e) {
            l.e(e);
          } finally {
            l.f();
          }
          !1 === e.namespaced && delete o.namespaced;
        }
      }
      function $a(e, c) {
        var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          f = t.isProperty,
          d = void 0 !== f && f;
        if (!c.length || (d && 1 === c.length)) return e;
        var r = c.shift();
        return (
          (e.modules[r] = e.modules[r] || {}),
          (e.modules[r].namespaced = !0),
          (e.modules[r].modules = e.modules[r].modules || {}),
          $a(e.modules[r], c, { isProperty: d })
        );
      }
      function Ga(e, c, t) {
        c && ("state" === t ? (e.state = c || e.state) : (e[t] = Object.assign({}, e[t], c)));
      }
      var Ka = t(62),
        Wa = t(76);
      function Ya(e, c) {
        var t;
        if ("undefined" == typeof Symbol || null == e[Symbol.iterator]) {
          if (
            Array.isArray(e) ||
            (t = (function (e, c) {
              if (!e) return;
              if ("string" == typeof e) return Ja(e, c);
              var t = Object.prototype.toString.call(e).slice(8, -1);
              "Object" === t && e.constructor && (t = e.constructor.name);
              if ("Map" === t || "Set" === t) return Array.from(e);
              if ("Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)) return Ja(e, c);
            })(e)) ||
            (c && e && "number" == typeof e.length)
          ) {
            t && (e = t);
            var i = 0,
              f = function () {};
            return {
              s: f,
              n: function () {
                return i >= e.length ? { done: !0 } : { done: !1, value: e[i++] };
              },
              e: function (e) {
                throw e;
              },
              f: f,
            };
          }
          throw new TypeError(
            "Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
          );
        }
        var d,
          r = !0,
          n = !1;
        return {
          s: function () {
            t = e[Symbol.iterator]();
          },
          n: function () {
            var e = t.next();
            return ((r = e.done), e);
          },
          e: function (e) {
            ((n = !0), (d = e));
          },
          f: function () {
            try {
              r || null == t.return || t.return();
            } finally {
              if (n) throw d;
            }
          },
        };
      }
      function Ja(e, c) {
        (null == c || c > e.length) && (c = e.length);
        for (var i = 0, t = new Array(c); i < c; i++) t[i] = e[i];
        return t;
      }
      var Za = t(47),
        Xa = t(24),
        ec = Xa.hexToNumberString,
        ac = Xa.toChecksumAddress,
        cc = Xa.numberToHex,
        tc = ["old", "new"],
        fc = function (e, c) {
          var t = new ((function () {
            function e(c) {
              (Object(Ka.a)(this, e),
                (this.address = ""),
                (this.version = "new"),
                (this.config = c.config),
                (this.web3 = new Za(new Za.providers.HttpProvider(c.config.rpcUrl))));
            }
            var c, t, d, r, n, o, l, h, x, m, y;
            return (
              Object(Wa.a)(e, [
                {
                  key: "initProvider",
                  value:
                    ((y = Object(f.a)(
                      regeneratorRuntime.mark(function e(c, t) {
                        var f;
                        return regeneratorRuntime.wrap(
                          function (e) {
                            for (;;)
                              switch ((e.prev = e.next)) {
                                case 0:
                                  return (
                                    (f = t.version),
                                    (e.prev = 1),
                                    (this.provider = c),
                                    (e.next = 5),
                                    this._setVersion(f)
                                  );
                                case 5:
                                  return ((e.next = 7), this._initProvider());
                                case 7:
                                  return e.abrupt("return", e.sent);
                                case 10:
                                  throw (
                                    (e.prev = 10),
                                    (e.t0 = e.catch(1)),
                                    new Error("Provider method initProvider has error: ".concat(e.t0.message))
                                  );
                                case 13:
                                case "end":
                                  return e.stop();
                              }
                          },
                          e,
                          this,
                          [[1, 10]],
                        );
                      }),
                    )),
                    function (e, c) {
                      return y.apply(this, arguments);
                    }),
                },
                {
                  key: "initWeb3",
                  value: function (e) {
                    try {
                      if (!e) throw new Error("Please set rpcUrl to params, current rpcUrl ".concat(e));
                      var c = new Za(new Za.providers.HttpProvider(e));
                      return ((this.web3 = c), c);
                    } catch (e) {
                      throw new Error("Provider method initWeb3 has error: ".concat(e.message));
                    }
                  },
                },
                {
                  key: "sendRequest",
                  value:
                    ((m = Object(f.a)(
                      regeneratorRuntime.mark(function e(c) {
                        var t,
                          f = this;
                        return regeneratorRuntime.wrap(
                          function (e) {
                            for (;;)
                              switch ((e.prev = e.next)) {
                                case 0:
                                  return (
                                    (e.prev = 0),
                                    (t = function (e) {
                                      return "old" === f.version ? f._sendAsync(e) : f.provider.request(e);
                                    }),
                                    (e.next = 4),
                                    t(c)
                                  );
                                case 4:
                                  return e.abrupt("return", e.sent);
                                case 7:
                                  throw (
                                    (e.prev = 7),
                                    (e.t0 = e.catch(0)),
                                    new Error("Provider method sendRequest has error: ".concat(e.t0.message))
                                  );
                                case 10:
                                case "end":
                                  return e.stop();
                              }
                          },
                          e,
                          null,
                          [[0, 7]],
                        );
                      }),
                    )),
                    function (e) {
                      return m.apply(this, arguments);
                    }),
                },
                {
                  key: "getWeb3",
                  value: function (e) {
                    try {
                      if (!e) throw new Error("Please set url to params, current url ".concat(e));
                      return new Za(e);
                    } catch (e) {
                      throw new Error("Provider method getWeb3 has error: ".concat(e.message));
                    }
                  },
                },
                {
                  key: "getContract",
                  value: function (e) {
                    var c = e.abi,
                      address = e.address;
                    return new this.web3.eth.Contract(c, address);
                  },
                },
                {
                  key: "deployContract",
                  value:
                    ((x = Object(f.a)(
                      regeneratorRuntime.mark(function e(c) {
                        var t, f, d, address, r, n, o, l, h, data, x;
                        return regeneratorRuntime.wrap(
                          function (e) {
                            for (;;)
                              switch ((e.prev = e.next)) {
                                case 0:
                                  return (
                                    (t = c.domain),
                                    (f = c.deploymentActions),
                                    (d = c.abi),
                                    (address = c.address),
                                    (e.prev = 1),
                                    (r = f.actions.filter(function (e) {
                                      return e.domain === t;
                                    })),
                                    (n = Object(Ia.a)(r, 1)),
                                    (o = n[0]),
                                    (l = o.bytecode),
                                    (h = o.expectedAddress),
                                    (e.next = 5),
                                    this.web3.eth.getCode(h)
                                  );
                                case 5:
                                  if ("0x" === e.sent) {
                                    e.next = 8;
                                    break;
                                  }
                                  throw new Error("Already deployed");
                                case 8:
                                  return (
                                    (data = this.getContract({ abi: d, address: address })
                                      .methods.deploy(l, f.salt)
                                      .encodeABI()),
                                    (x = {
                                      method: "eth_sendTransaction",
                                      params: [
                                        {
                                          from: this.address,
                                          to: this.getContract()._address,
                                          gas: cc(6e6),
                                          gasPrice: "0x100000000",
                                          value: 0,
                                          data: data,
                                        },
                                      ],
                                      from: this.address,
                                    }),
                                    (e.next = 12),
                                    this.sendRequest(x)
                                  );
                                case 12:
                                  return e.abrupt("return", e.sent);
                                case 15:
                                  throw (
                                    (e.prev = 15),
                                    (e.t0 = e.catch(1)),
                                    new Error("Provider method deployContract has error: ".concat(e.t0.message))
                                  );
                                case 18:
                                case "end":
                                  return e.stop();
                              }
                          },
                          e,
                          this,
                          [[1, 15]],
                        );
                      }),
                    )),
                    function (e) {
                      return x.apply(this, arguments);
                    }),
                },
                {
                  key: "contractRequest",
                  value:
                    ((h = Object(f.a)(
                      regeneratorRuntime.mark(function e(c) {
                        var t,
                          data,
                          f,
                          d,
                          r,
                          n,
                          o,
                          l,
                          h,
                          x,
                          m,
                          y = this;
                        return regeneratorRuntime.wrap(
                          function (e) {
                            for (;;)
                              switch ((e.prev = e.next)) {
                                case 0:
                                  return (
                                    (t = c.methodName),
                                    (data = c.data),
                                    (f = c.to),
                                    (d = c.from),
                                    (r = c.gas),
                                    (n = c.value),
                                    (o = void 0 === n ? 0 : n),
                                    (l = this.config),
                                    (h = l.rpcCallRetryAttempt),
                                    (x = l.blockGasLimit),
                                    (e.prev = 2),
                                    (m = { to: f, data: data, value: o, from: d || this.address, gas: r || x + 1e5 }),
                                    (e.next = 6),
                                    this._repeatUntilResult(function () {
                                      return y.web3.eth[t](m);
                                    }, h)
                                  );
                                case 6:
                                  return e.abrupt("return", e.sent);
                                case 9:
                                  throw (
                                    (e.prev = 9),
                                    (e.t0 = e.catch(2)),
                                    new Error("Provider method contractRequest has error: ".concat(e.t0.message))
                                  );
                                case 12:
                                case "end":
                                  return e.stop();
                              }
                          },
                          e,
                          this,
                          [[2, 9]],
                        );
                      }),
                    )),
                    function (e) {
                      return h.apply(this, arguments);
                    }),
                },
                {
                  key: "getBalance",
                  value:
                    ((l = Object(f.a)(
                      regeneratorRuntime.mark(function e(c) {
                        var address,
                          t,
                          f,
                          d,
                          r = this;
                        return regeneratorRuntime.wrap(
                          function (e) {
                            for (;;)
                              switch ((e.prev = e.next)) {
                                case 0:
                                  return (
                                    (address = c.address),
                                    (t = this.config.rpcCallRetryAttempt),
                                    (e.prev = 2),
                                    (f = { method: "eth_getBalance", params: [address, "latest"] }),
                                    (e.next = 6),
                                    this._repeatUntilResult(function () {
                                      return r.sendRequest(f);
                                    }, t)
                                  );
                                case 6:
                                  return ((d = e.sent), e.abrupt("return", ec(d)));
                                case 10:
                                  throw (
                                    (e.prev = 10),
                                    (e.t0 = e.catch(2)),
                                    new Error("Provider method getBalance has error: ".concat(e.t0.message))
                                  );
                                case 13:
                                case "end":
                                  return e.stop();
                              }
                          },
                          e,
                          this,
                          [[2, 10]],
                        );
                      }),
                    )),
                    function (e) {
                      return l.apply(this, arguments);
                    }),
                },
                {
                  key: "waitForTxReceipt",
                  value:
                    ((o = Object(f.a)(
                      regeneratorRuntime.mark(function e(c) {
                        var t,
                          f,
                          d,
                          r = this;
                        return regeneratorRuntime.wrap(
                          function (e) {
                            for (;;)
                              switch ((e.prev = e.next)) {
                                case 0:
                                  return (
                                    (t = c.txHash),
                                    (f = this.config.rpcCallRetryAttempt),
                                    (e.prev = 2),
                                    (d = { method: "eth_getTransactionReceipt", params: [t] }),
                                    (e.next = 6),
                                    this._repeatUntilResult(function () {
                                      return r.sendRequest(d);
                                    }, 10 * f)
                                  );
                                case 6:
                                  return e.abrupt("return", e.sent);
                                case 9:
                                  throw (
                                    (e.prev = 9),
                                    (e.t0 = e.catch(2)),
                                    new Error("Provider method waitForTxReceipt has error: ".concat(e.t0.message))
                                  );
                                case 12:
                                case "end":
                                  return e.stop();
                              }
                          },
                          e,
                          this,
                          [[2, 9]],
                        );
                      }),
                    )),
                    function (e) {
                      return o.apply(this, arguments);
                    }),
                },
                {
                  key: "batchRequest",
                  value:
                    ((n = Object(f.a)(
                      regeneratorRuntime.mark(function e(c) {
                        var t, f, d, r, n, o, l, h, x;
                        return regeneratorRuntime.wrap(
                          function (e) {
                            for (;;)
                              switch ((e.prev = e.next)) {
                                case 0:
                                  ((t = c.txs),
                                    (f = c.callback),
                                    (e.prev = 1),
                                    (d = []),
                                    (r = Ya(t.entries())),
                                    (e.prev = 4),
                                    r.s());
                                case 6:
                                  if ((n = r.n()).done) {
                                    e.next = 17;
                                    break;
                                  }
                                  return (
                                    (o = Object(Ia.a)(n.value, 2)),
                                    (l = o[0]),
                                    (h = o[1]),
                                    (x = this.sendRequest({ method: "eth_sendTransaction", params: [h] })),
                                    (e.next = 11),
                                    this._sleep(1e3)
                                  );
                                case 11:
                                  if (l % 2 || 0 === l) {
                                    e.next = 14;
                                    break;
                                  }
                                  return ((e.next = 14), x);
                                case 14:
                                  d.push(x);
                                case 15:
                                  e.next = 6;
                                  break;
                                case 17:
                                  e.next = 22;
                                  break;
                                case 19:
                                  ((e.prev = 19), (e.t0 = e.catch(4)), r.e(e.t0));
                                case 22:
                                  return ((e.prev = 22), r.f(), e.finish(22));
                                case 25:
                                  return (f(d), (e.next = 28), Promise.all(d));
                                case 28:
                                  return e.abrupt("return", e.sent);
                                case 31:
                                  throw ((e.prev = 31), (e.t1 = e.catch(1)), new Error(e.t1.message));
                                case 34:
                                case "end":
                                  return e.stop();
                              }
                          },
                          e,
                          this,
                          [
                            [1, 31],
                            [4, 19, 22, 25],
                          ],
                        );
                      }),
                    )),
                    function (e) {
                      return n.apply(this, arguments);
                    }),
                },
                {
                  key: "checkNetworkVersion",
                  value:
                    ((r = Object(f.a)(
                      regeneratorRuntime.mark(function e() {
                        return regeneratorRuntime.wrap(
                          function (e) {
                            for (;;)
                              switch ((e.prev = e.next)) {
                                case 0:
                                  return ((e.prev = 0), (e.next = 3), this.sendRequest({ method: "net_version" }));
                                case 3:
                                  return e.abrupt("return", e.sent);
                                case 6:
                                  throw (
                                    (e.prev = 6),
                                    (e.t0 = e.catch(0)),
                                    new Error("Provider method _checkNetworkVersion has error: ".concat(e.t0.message))
                                  );
                                case 9:
                                case "end":
                                  return e.stop();
                              }
                          },
                          e,
                          this,
                          [[0, 6]],
                        );
                      }),
                    )),
                    function () {
                      return r.apply(this, arguments);
                    }),
                },
                {
                  key: "on",
                  value: function (e) {
                    var c = e.method,
                      t = e.callback;
                    try {
                      this.provider.on(c, t);
                    } catch (e) {
                      throw new Error("Provider method _checkNetworkVersion has error: ".concat(e.message));
                    }
                  },
                },
                {
                  key: "_initProvider",
                  value:
                    ((d = Object(f.a)(
                      regeneratorRuntime.mark(function e() {
                        var c,
                          t,
                          f,
                          d,
                          r = this;
                        return regeneratorRuntime.wrap(
                          function (e) {
                            for (;;)
                              switch ((e.prev = e.next)) {
                                case 0:
                                  return (
                                    (e.prev = 0),
                                    (c = function () {
                                      return "old" === r.version
                                        ? r.provider.enable()
                                        : r.sendRequest({ method: "eth_requestAccounts" });
                                    }),
                                    this.provider.injectedRequest &&
                                      "function" == typeof this.provider.injectedRequest &&
                                      (c = function () {
                                        return r.provider.injectedRequest();
                                      }),
                                    (e.next = 5),
                                    c()
                                  );
                                case 5:
                                  if (((t = e.sent), (f = Object(Ia.a)(t, 1)), (d = f[0]))) {
                                    e.next = 10;
                                    break;
                                  }
                                  throw new Error("Locked metamask");
                                case 10:
                                  return (
                                    (this.address = d),
                                    this.provider.on("accountsChanged", function (e) {
                                      return r._onAccountsChanged(e);
                                    }),
                                    this.provider.on("chainChanged", function (e) {
                                      return r._onNetworkChanged({ id: e });
                                    }),
                                    (e.next = 15),
                                    this.checkNetworkVersion()
                                  );
                                case 15:
                                  return ((this.config.id = e.sent), e.abrupt("return", ac(d)));
                                case 19:
                                  throw (
                                    (e.prev = 19),
                                    (e.t0 = e.catch(0)),
                                    new Error("Provider method _initProvider has error: ".concat(e.t0.message))
                                  );
                                case 22:
                                case "end":
                                  return e.stop();
                              }
                          },
                          e,
                          this,
                          [[0, 19]],
                        );
                      }),
                    )),
                    function () {
                      return d.apply(this, arguments);
                    }),
                },
                {
                  key: "_sleep",
                  value: function (time) {
                    return new Promise(function (e) {
                