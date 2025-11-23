// Web3 Provider Setup

JsonRpcProvider", function () {
          return Oe;
        }),
        t.d(c, "FallbackProvider", function () {
          return oa;
        }),
        t.d(c, "AlchemyProvider", function () {
          return Re;
        }),
        t.d(c, "AlchemyWebSocketProvider", function () {
          return De;
        }),
        t.d(c, "CloudflareProvider", function () {
          return Ue;
        }),
        t.d(c, "EtherscanProvider", function () {
          return Ke;
        }),
        t.d(c, "InfuraProvider", function () {
          return xa;
        }),
        t.d(c, "InfuraWebSocketProvider", function () {
          return ha;
        }),
        t.d(c, "JsonRpcProvider", function () {
          return Se;
        }),
        t.d(c, "JsonRpcBatchProvider", function () {
          return pa;
        }),
        t.d(c, "NodesmithProvider", function () {
          return ga;
        }),
        t.d(c, "PocketProvider", function () {
          return wa;
        }),
        t.d(c, "StaticJsonRpcProvider", function () {
          return Be;
        }),
        t.d(c, "Web3Provider", function () {
          return Ma;
        }),
        t.d(c, "WebSocketProvider", function () {
          return Ce;
        }),
        t.d(c, "IpcProvider", function () {
          return sa;
        }),
        t.d(c, "JsonRpcSigner", function () {
          return we;
        }),
        t.d(c, "getDefaultProvider", function () {
          return ka;
        }),
        t.d(c, "getNetwork", function () {
          return y;
        }),
        t.d(c, "isCommunityResource", function () {
          return R;
        }),
        t.d(c, "isCommunityResourcable", function () {
          return D;
        }),
        t.d(c, "showThrottleMessage", function () {
          return F;
        }),
        t.d(c, "Formatter", function () {
          return P;
        }));
      var f = t(110),
        d = t(3);
      const r = new d.b("networks/5.6.0");
      function n(e) {
        const c = function (c, t) {
          null == t && (t = {});
          const f = [];
          if (c.InfuraProvider && "-" !== t.infura)
            try {
              f.push(new c.InfuraProvider(e, t.infura));
            } catch (e) {}
          if (c.EtherscanProvider && "-" !== t.etherscan)
            try {
              f.push(new c.EtherscanProvider(e, t.etherscan));
            } catch (e) {}
          if (c.AlchemyProvider && "-" !== t.alchemy)
            try {
              f.push(new c.AlchemyProvider(e, t.alchemy));
            } catch (e) {}
          if (c.PocketProvider && "-" !== t.pocket) {
            const t = ["goerli", "ropsten", "rinkeby"];
            try {
              const d = new c.PocketProvider(e);
              d.network && -1 === t.indexOf(d.network.name) && f.push(d);
            } catch (e) {}
          }
          if (c.CloudflareProvider && "-" !== t.cloudflare)
            try {
              f.push(new c.CloudflareProvider(e));
            } catch (e) {}
          if (0 === f.length) return null;
          if (c.FallbackProvider) {
            let d = 1;
            return (null != t.quorum ? (d = t.quorum) : "homestead" === e && (d = 2), new c.FallbackProvider(f, d));
          }
          return f[0];
        };
        return (
          (c.renetwork = function (e) {
            return n(e);
          }),
          c
        );
      }
      function o(e, c) {
        const t = function (t, f) {
          return t.JsonRpcProvider ? new t.JsonRpcProvider(e, c) : null;
        };
        return (
          (t.renetwork = function (c) {
            return o(e, c);
          }),
          t
        );
      }
      const l = {
          chainId: 1,
          ensAddress: "0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e",
          name: "homestead",
          _defaultProvider: n("homestead"),
        },
        h = {
          chainId: 3,
          ensAddress: "0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e",
          name: "ropsten",
          _defaultProvider: n("ropsten"),
        },
        x = {
          chainId: 63,
          name: "classicMordor",
          _defaultProvider: o("https://www.ethercluster.com/mordor", "classicMordor"),
        },
        m = {
          unspecified: { chainId: 0, name: "unspecified" },
          homestead: l,
          mainnet: l,
          morden: { chainId: 2, name: "morden" },
          ropsten: h,
          testnet: h,
          rinkeby: {
            chainId: 4,
            ensAddress: "0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e",
            name: "rinkeby",
            _defaultProvider: n("rinkeby"),
          },
          kovan: { chainId: 42, name: "kovan", _defaultProvider: n("kovan") },
          goerli: {
            chainId: 5,
            ensAddress: "0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e",
            name: "goerli",
            _defaultProvider: n("goerli"),
          },
          kintsugi: { chainId: 1337702, name: "kintsugi" },
          classic: { chainId: 61, name: "classic", _defaultProvider: o("https://www.ethercluster.com/etc", "classic") },
          classicMorden: { chainId: 62, name: "classicMorden" },
          classicMordor: x,
          classicTestnet: x,
          classicKotti: {
            chainId: 6,
            name: "classicKotti",
            _defaultProvider: o("https://www.ethercluster.com/kotti", "classicKotti"),
          },
          xdai: { chainId: 100, name: "xdai" },
          matic: { chainId: 137, name: "matic" },
          maticmum: { chainId: 80001, name: "maticmum" },
          optimism: { chainId: 10, name: "optimism" },
          "optimism-kovan": { chainId: 69, name: "optimism-kovan" },
          "optimism-goerli": { chainId: 420, name: "optimism-goerli" },
          arbitrum: { chainId: 42161, name: "arbitrum" },
          "arbitrum-rinkeby": { chainId: 421611, name: "arbitrum-rinkeby" },
          bnb: { chainId: 56, name: "bnb" },
          bnbt: { chainId: 97, name: "bnbt" },
        };
      function y(e) {
        if (null == e) return null;
        if ("number" == typeof e) {
          for (const c in m) {
            const t = m[c];
            if (t.chainId === e)
              return {
                name: t.name,
                chainId: t.chainId,
                ensAddress: t.ensAddress || null,
                _defaultProvider: t._defaultProvider || null,
              };
          }
          return { chainId: e, name: "unknown" };
        }
        if ("string" == typeof e) {
          const c = m[e];
          return null == c
            ? null
            : {
                name: c.name,
                chainId: c.chainId,
                ensAddress: c.ensAddress,
                _defaultProvider: c._defaultProvider || null,
              };
        }
        const c = m[e.name];
        if (!c)
          return ("number" != typeof e.chainId && r.throwArgumentError("invalid network chainId", "network", e), e);
        0 !== e.chainId && e.chainId !== c.chainId && r.throwArgumentError("network chainId mismatch", "network", e);
        let t = e._defaultProvider || null;
        var f;
        return (
          null == t &&
            c._defaultProvider &&
            (t =
              (f = c._defaultProvider) && "function" == typeof f.renetwork
                ? c._defaultProvider.renetwork(e)
                : c._defaultProvider),
          { name: e.name, chainId: c.chainId, ensAddress: e.ensAddress || c.ensAddress || null, _defaultProvider: t }
        );
      }
      var v = t(149),
        w = t(52),
        _ = t(0),
        A = t(539),
        S = t(1596),
        M = t(2),
        E = t(753),
        k = t(75),
        I = t(63),
        C = t(419),
        T = t.n(C);
      var L = t(33),
        B = t(540),
        O = t(43);
      const N = new d.b("providers/5.6.1");
      class P {
        constructor() {
          (N.checkNew(new.target, P), (this.formats = this.getDefaultFormats()));
        }
        getDefaultFormats() {
          const e = {},
            address = this.address.bind(this),
            c = this.bigNumber.bind(this),
            t = this.blockTag.bind(this),
            data = this.data.bind(this),
            f = this.hash.bind(this),
            d = this.hex.bind(this),
            r = this.number.bind(this),
            n = this.type.bind(this);
          return (
            (e.transaction = {
              hash: f,
              type: n,
              accessList: P.allowNull(this.accessList.bind(this), null),
              blockHash: P.allowNull(f, null),
              blockNumber: P.allowNull(r, null),
              transactionIndex: P.allowNull(r, null),
              confirmations: P.allowNull(r, null),
              from: address,
              gasPrice: P.allowNull(c),
              maxPriorityFeePerGas: P.allowNull(c),
              maxFeePerGas: P.allowNull(c),
              gasLimit: c,
              to: P.allowNull(address, null),
              value: c,
              nonce: r,
              data: data,
              r: P.allowNull(this.uint256),
              s: P.allowNull(this.uint256),
              v: P.allowNull(r),
              creates: P.allowNull(address, null),
              raw: P.allowNull(data),
            }),
            (e.transactionRequest = {
              from: P.allowNull(address),
              nonce: P.allowNull(r),
              gasLimit: P.allowNull(c),
              gasPrice: P.allowNull(c),
              maxPriorityFeePerGas: P.allowNull(c),
              maxFeePerGas: P.allowNull(c),
              to: P.allowNull(address),
              value: P.allowNull(c),
              data: P.allowNull((e) => this.data(e, !0)),
              type: P.allowNull(r),
              accessList: P.allowNull(this.accessList.bind(this), null),
            }),
            (e.receiptLog = {
              transactionIndex: r,
              blockNumber: r,
              transactionHash: f,
              address: address,
              topics: P.arrayOf(f),
              data: data,
              logIndex: r,
              blockHash: f,
            }),
            (e.receipt = {
              to: P.allowNull(this.address, null),
              from: P.allowNull(this.address, null),
              contractAddress: P.allowNull(address, null),
              transactionIndex: r,
              root: P.allowNull(d),
              gasUsed: c,
              logsBloom: P.allowNull(data),
              blockHash: f,
              transactionHash: f,
              logs: P.arrayOf(this.receiptLog.bind(this)),
              blockNumber: r,
              confirmations: P.allowNull(r, null),
              cumulativeGasUsed: c,
              effectiveGasPrice: P.allowNull(c),
              status: P.allowNull(r),
              type: n,
            }),
            (e.block = {
              hash: P.allowNull(f),
              parentHash: f,
              number: r,
              timestamp: r,
              nonce: P.allowNull(d),
              difficulty: this.difficulty.bind(this),
              gasLimit: c,
              gasUsed: c,
              miner: P.allowNull(address),
              extraData: data,
              transactions: P.allowNull(P.arrayOf(f)),
              baseFeePerGas: P.allowNull(c),
            }),
            (e.blockWithTransactions = Object(M.g)(e.block)),
            (e.blockWithTransactions.transactions = P.allowNull(P.arrayOf(this.transactionResponse.bind(this)))),
            (e.filter = {
              fromBlock: P.allowNull(t, void 0),
              toBlock: P.allowNull(t, void 0),
              blockHash: P.allowNull(f, void 0),
              address: P.allowNull(address, void 0),
              topics: P.allowNull(this.topics.bind(this), void 0),
            }),
            (e.filterLog = {
              blockNumber: P.allowNull(r),
              blockHash: P.allowNull(f),
              transactionIndex: r,
              removed: P.allowNull(this.boolean.bind(this)),
              address: address,
              data: P.allowFalsish(data, "0x"),
              topics: P.arrayOf(f),
              transactionHash: f,
              logIndex: r,
            }),
            e
          );
        }
        accessList(e) {
          return Object(O.accessListify)(e || []);
        }
        number(e) {
          return "0x" === e ? 0 : w.a.from(e).toNumber();
        }
        type(e) {
          return "0x" === e || null == e ? 0 : w.a.from(e).toNumber();
        }
        bigNumber(e) {
          return w.a.from(e);
        }
        boolean(e) {
          if ("boolean" == typeof e) return e;
          if ("string" == typeof e) {
            if ("true" === (e = e.toLowerCase())) return !0;
            if ("false" === e) return !1;
          }
          throw new Error("invalid boolean - " + e);
        }
        hex(e, c) {
          return "string" == typeof e && (c || "0x" === e.substring(0, 2) || (e = "0x" + e), Object(_.l)(e))
            ? e.toLowerCase()
            : N.throwArgumentError("invalid hash", "value", e);
        }
        data(e, c) {
          const t = this.hex(e, c);
          if (t.length % 2 != 0) throw new Error("invalid data; odd-length - " + e);
          return t;
        }
        address(e) {
          return Object(L.a)(e);
        }
        callAddress(e) {
          if (!Object(_.l)(e, 32)) return null;
          const address = Object(L.a)(Object(_.e)(e, 12));
          return address === B.a ? null : address;
        }
        contractAddress(e) {
          return Object(L.b)(e);
        }
        blockTag(e) {
          if (null == e) return "latest";
          if ("earliest" === e) return "0x0";
          if ("latest" === e || "pending" === e) return e;
          if ("number" == typeof e || Object(_.l)(e)) return Object(_.g)(e);
          throw new Error("invalid blockTag");
        }
        hash(e, c) {
          const t = this.hex(e, c);
          return 32 !== Object(_.d)(t) ? N.throwArgumentError("invalid hash", "value", e) : t;
        }
        difficulty(e) {
          if (null == e) return null;
          const c = w.a.from(e);
          try {
            return c.toNumber();
          } catch (e) {}
          return null;
        }
        uint256(e) {
          if (!Object(_.l)(e)) throw new Error("invalid uint256");
          return Object(_.h)(e, 32);
        }
        _block(e, c) {
          null != e.author && null == e.miner && (e.miner = e.author);
          const t = null != e._difficulty ? e._difficulty : e.difficulty,
            f = P.check(c, e);
          return ((f._difficulty = null == t ? null : w.a.from(t)), f);
        }
        block(e) {
          return this._block(e, this.formats.block);
        }
        blockWithTransactions(e) {
          return this._block(e, this.formats.blockWithTransactions);
        }
        transactionRequest(e) {
          return P.check(this.formats.transactionRequest, e);
        }
        transactionResponse(e) {
          (null != e.gas && null == e.gasLi