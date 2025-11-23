// Poseidon Hash Function

poseidon size");
            return (e.tm.setBuff(t, r), e.tm.instance.exports.poseidon(t, n, f), e.tm.getBuff(f, 32));
          };
        return ((r.F = c), r);
      }
      function n(e) {
        const c = new d.a(d.b.e("21888242871839275222246405745257275088548364400416034343698204186575808495617")),
          t = [56, 57, 56, 60, 60, 63, 64, 63, 60, 66, 60, 65, 70, 60, 64, 68],
          r = f.a.C.length,
          n = new Uint8Array(5 * r * 4),
          o = new Uint32Array(n.buffer);
        for (let i = 0; i < r; i++) {
          o[5 * i] = t[i];
          const d = new Uint8Array(32 * f.a.C[i].length);
          for (let e = 0; e < f.a.C[i].length; e++) c.toRprLEM(d, 32 * e, c.e(f.a.C[i][e]));
          o[5 * i + 1] = e.alloc(d);
          const r = new Uint8Array(32 * f.a.S[i].length);
          for (let e = 0; e < f.a.S[i].length; e++) c.toRprLEM(r, 32 * e, c.e(f.a.S[i][e]));
          o[5 * i + 2] = e.alloc(r);
          const n = f.a.M[i].length,
            l = new Uint8Array(32 * n * n);
          for (let e = 0; e < n; e++) for (let t = 0; t < n; t++) c.toRprLEM(l, 32 * (e * n + t), c.e(f.a.M[i][t][e]));
          o[5 * i + 3] = e.alloc(l);
          const h = new Uint8Array(32 * n * n);
          for (let e = 0; e < n; e++) for (let t = 0; t < n; t++) c.toRprLEM(h, 32 * (e * n + t), c.e(f.a.P[i][t][e]));
          o[5 * i + 4] = e.alloc(h);
        }
        const l = e.alloc(n),
          h = e.alloc(32 * (r + 1) * 32);
        (!(function () {
          const c = e.addFunction("poseidon_addConstant");
          (c.addParam("t", "i32"),
            c.addParam("pC", "i32"),
            c.setReturnType("i32"),
            c.addLocal("i", "i32"),
            c.addLocal("pState", "i32"));
          const t = c.getCodeBuilder();
          c.addCode(
            t.setLocal("pState", t.i32_const(h)),
            t.setLocal("i", t.i32_const(0)),
            t.block(
              t.loop(
                t.br_if(1, t.i32_eq(t.getLocal("i"), t.getLocal("t"))),
                t.call("frm_add", t.getLocal("pC"), t.getLocal("pState"), t.getLocal("pState")),
                t.setLocal("pC", t.i32_add(t.getLocal("pC"), t.i32_const(32))),
                t.setLocal("pState", t.i32_add(t.getLocal("pState"), t.i32_const(32))),
                t.setLocal("i", t.i32_add(t.getLocal("i"), t.i32_const(1))),
                t.br(0),
              ),
            ),
            t.ret(t.getLocal("pC")),
          );
        })(),
          (function () {
            const c = e.addFunction("poseidon_power5");
            c.addParam("p", "i32");
            const t = c.getCodeBuilder(),
              f = t.i32_const(e.alloc(32));
            c.addCode(
              t.call("frm_square", t.getLocal("p"), f),
              t.call("frm_square", f, f),
              t.call("frm_mul", t.getLocal("p"), f, t.getLocal("p")),
            );
          })(),
          (function () {
            const c = e.addFunction("poseidon_power5all");
            (c.addParam("t", "i32"), c.addLocal("i", "i32"), c.addLocal("pState", "i32"));
            const t = c.getCodeBuilder();
            c.addCode(
              t.setLocal("pState", t.i32_const(h)),
              t.setLocal("i", t.i32_const(0)),
              t.block(
                t.loop(
                  t.br_if(1, t.i32_eq(t.getLocal("i"), t.getLocal("t"))),
                  t.call("poseidon_power5", t.getLocal("pState")),
                  t.setLocal("pState", t.i32_add(t.getLocal("pState"), t.i32_const(32))),
                  t.setLocal("i", t.i32_add(t.getLocal("i"), t.i32_const(1))),
                  t.br(0),
                ),
              ),
            );
          })(),
          (function () {
            const c = e.addFunction("poseidon_applyMatrix");
            (c.addParam("t", "i32"),
              c.addParam("pM", "i32"),
              c.addLocal("i", "i32"),
              c.addLocal("j", "i32"),
              c.addLocal("pState", "i32"),
              c.addLocal("pStateAux", "i32"));
            const t = c.getCodeBuilder(),
              f = e.alloc(32 * (r + 1) * 32),
              d = e.alloc(32);
            c.addCode(
              t.setLocal("pStateAux", t.i32_const(f)),
              t.setLocal("i", t.i32_const(0)),
              t.block(
                t.loop(
                  t.br_if(1, t.i32_eq(t.getLocal("i"), t.getLocal("t"))),
                  t.call("frm_zero", t.getLocal("pStateAux")),
                  t.setLocal("pState", t.i32_const(h)),
                  t.setLocal("j", t.i32_const(0)),
                  t.block(
                    t.loop(
                      t.br_if(1, t.i32_eq(t.getLocal("j"), t.getLocal("t"))),
                      t.call("frm_mul", t.getLocal("pState"), t.getLocal("pM"), t.i32_const(d)),
                      t.call("frm_add", t.i32_const(d), t.getLocal("pStateAux"), t.getLocal("pStateAux")),
                      t.setLocal("pM", t.i32_add(t.getLocal("pM"), t.i32_const(32))),
                      t.setLocal("pState", t.i32_add(t.getLocal("pState"), t.i32_const(32))),
                      t.setLocal("j", t.i32_add(t.getLocal("j"), t.i32_const(1))),
                      t.br(0),
                    ),
                  ),
                  t.setLocal("pStateAux", t.i32_add(t.getLocal("pStateAux"), t.i32_const(32))),
                  t.setLocal("i", t.i32_add(t.getLocal("i"), t.i32_const(1))),
                  t.br(0),
                ),
              ),
              t.setLocal("pStateAux", t.i32_const(f)),
              t.setLocal("pState", t.i32_const(h)),
              t.setLocal("i", t.i32_const(0)),
              t.block(
                t.loop(
                  t.br_if(1, t.i32_eq(t.getLocal("i"), t.getLocal("t"))),
                  t.call("frm_copy", t.getLocal("pStateAux"), t.getLocal("pState")),
                  t.setLocal("pState", t.i32_add(t.getLocal("pState"), t.i32_const(32))),
                  t.setLocal("pStateAux", t.i32_add(t.getLocal("pStateAux"), t.i32_const(32))),
                  t.setLocal("i", t.i32_add(t.getLocal("i"), t.i32_const(1))),
                  t.br(0),
                ),
              ),
            );
          })(),
          (function () {
            const c = e.addFunction("poseidon_applySMatrix");
            (c.addParam("t", "i32"),
              c.addParam("pS", "i32"),
              c.setReturnType("i32"),
              c.addLocal("i", "i32"),
              c.addLocal("pState", "i32"));
            const t = c.getCodeBuilder(),
              f = e.alloc(32),
              d = e.alloc(32);
            c.addCode(
              t.call("frm_zero", t.i32_const(f)),
              t.setLocal("pState", t.i32_const(h)),
              t.setLocal("i", t.i32_const(0)),
              t.block(
                t.loop(
                  t.br_if(1, t.i32_eq(t.getLocal("i"), t.getLocal("t"))),
                  t.call("frm_mul", t.getLocal("pState"), t.getLocal("pS"), t.i32_const(d)),
                  t.call("frm_add", t.i32_const(f), t.i32_const(d), t.i32_const(f)),
                  t.setLocal("pS", t.i32_add(t.getLocal("pS"), t.i32_const(32))),
                  t.setLocal("pState", t.i32_add(t.getLocal("pState"), t.i32_const(32))),
                  t.setLocal("i", t.i32_add(t.getLocal("i"), t.i32_const(1))),
                  t.br(0),
                ),
              ),
              t.setLocal("pState", t.i32_const(h + 32)),
              t.setLocal("i", t.i32_const(1)),
              t.block(
                t.loop(
                  t.br_if(1, t.i32_eq(t.getLocal("i"), t.getLocal("t"))),
                  t.call("frm_mul", t.i32_const(h), t.getLocal("pS"), t.i32_const(d)),
                  t.call("frm_add", t.getLocal("pState"), t.i32_const(d), t.getLocal("pState")),
                  t.setLocal("pS", t.i32_add(t.getLocal("pS"), t.i32_const(32))),
                  t.setLocal("pState", t.i32_add(t.getLocal("pState"), t.i32_const(32))),
                  t.setLocal("i", t.i32_add(t.getLocal("i"), t.i32_const(1))),
                  t.br(0),
                ),
              ),
              t.call("frm_copy", t.i32_const(f), t.i32_const(h)),
              t.ret(t.getLocal("pS")),
            );
          })(),
          (function () {
            const c = e.addFunction("poseidon");
            (c.addParam("pIn", "i32"),
              c.addParam("n", "i32"),
              c.addParam("pOut", "i32"),
              c.addLocal("pC", "i32"),
              c.addLocal("pS", "i32"),
              c.addLocal("pM", "i32"),
              c.addLocal("pP", "i32"),
              c.addLocal("t", "i32"),
              c.addLocal("i", "i32"),
              c.addLocal("nRoundsP", "i32"),
              c.addLocal("pAux", "i32"));
            const t = c.getCodeBuilder();
            c.addCode(
              t.setLocal("t", t.i32_add(t.getLocal("n"), t.i32_const(1))),
              t.setLocal(
                "pAux",
                t.i32_add(t.i32_const(l), t.i32_mul(t.i32_sub(t.getLocal("n"), t.i32_const(1)), t.i32_const(20))),
              ),
              t.setLocal("nRoundsP", t.i32_load(t.getLocal("pAux"))),
              t.setLocal("pC", t.i32_load(t.i32_add(t.getLocal("pAux"), t.i32_const(4)))),
              t.setLocal("pS", t.i32_load(t.i32_add(t.getLocal("pAux"), t.i32_const(8)))),
              t.setLocal("pM", t.i32_load(t.i32_add(t.getLocal("pAux"), t.i32_const(12)))),
              t.setLocal("pP", t.i32_load(t.i32_add(t.getLocal("pAux"), t.i32_const(16)))),
              t.call("frm_zero", t.i32_const(h)),
              t.setLocal("i", t.i32_const(1)),
              t.block(
                t.loop(
                  t.call(
                    "frm_copy",
                    t.i32_add(
                      t.getLocal("pIn"),
                      t.i32_mul(t.i32_sub(t.getLocal("i"), t.i32_const(1)), t.i32_const(32)),
                    ),
                    t.i32_add(t.i32_const(h), t.i32_mul(t.getLocal("i"), t.i32_const(32))),
                  ),
                  t.br_if(1, t.i32_eq(t.getLocal("i"), t.getLocal("n"))),
                  t.setLocal("i", t.i32_add(t.getLocal("i"), t.i32_const(1))),
                  t.br(0),
                ),
              ),
              t.setLocal("pC", t.call("poseidon_addConstant", t.getLocal("t"), t.getLocal("pC"))),
              t.setLocal("i", t.i32_const(0)),
              t.block(
                t.loop(
                  t.br_if(1, t.i32_eq(t.getLocal("i"), t.i32_const(3))),
                  t.call("poseidon_power5all", t.getLocal("t")),
                  t.setLocal("pC", t.call("poseidon_addConstant", t.getLocal("t"), t.getLocal("pC"))),
                  t.call("poseidon_applyMatrix", t.getLocal("t"), t.getLocal("pM")),
                  t.setLocal("i", t.i32_add(t.getLocal("i"), t.i32_const(1))),
                  t.br(0),
                ),
              ),
              t.call("poseidon_power5all", t.getLocal("t")),
              t.setLocal("pC", t.call("poseidon_addConstant", t.getLocal("t"), t.getLocal("pC"))),
              t.call("poseidon_applyMatrix", t.getLocal("t"), t.getLocal("pP")),
              t.setLocal("i", t.i32_const(0)),
              t.block(
                t.loop(
                  t.br_if(1, t.i32_eq(t.getLocal("i"), t.getLocal("nRoundsP"))),
                  t.call("poseidon_power5", t.i32_const(h)),
                  t.call("frm_add", t.i32_const(h), t.getLocal("pC"), t.i32_const(h)),
                  t.setLocal("pC", t.i32_add(t.getLocal("pC"), t.i32_const(32))),
                  t.setLocal("pS", t.call("poseidon_applySMatrix", t.getLocal("t"), t.getLocal("pS"))),
                  t.setLocal("i", t.i32_add(t.getLocal("i"), t.i32_const(1))),
                  t.br(0),
                ),
              ),
              t.setLocal("i", t.i32_const(0)),
              t.block(
                t.loop(
                  t.br_if(1, t.i32_eq(t.getLocal("i"), t.i32_const(3))),
                  t.call("poseidon_power5all", t.getLocal("t")),
                  t.setLocal("pC", t.call("poseidon_addConstant", t.getLocal("t"), t.getLocal("pC"))),
                  t.call("poseidon_applyMatrix", t.getLocal("t"), t.getLocal("pM")),
                  t.setLocal("i", t.i32_add(t.getLocal("i"), t.i32_const(1))),
                  t.br(0),
                ),
              ),
              t.call("poseidon_power5all", t.getLocal("t")),
              t.call("poseidon_applyMatrix", t.getLocal("t"), t.getLocal("pM")),
              t.call("frm_copy", t.i32_const(h), t.getLocal("pOut")),
            );
          })(),
          e.exportFunction("poseidon"));
      }
    },
    function (e, c, t) {
      "use strict";
      t.d(c, "a", function () {
        return w;
      });
      var f = t(11),
        d = t(10),
        r = t(7),
        n = t(27),
        o = t(5),
        l = t(101),
        h = t(148);
      const x = {
        name: "BDialog",
        components: Object(f.a)({}, n.a.name, n.a),
        directives: { trapFocus: l.a },
        extends: h.a,
        props: {
          title: String,
          message: [String, Array],
          icon: String,
          iconPack: String,
          hasIcon: Boolean,
          type: { type: String, default: "is-primary" },
          size: String,
          confirmText: {
            type: String,
            default: function () {
              return r.c.defaultDialogConfirmText ? r.c.defaultDialogConfirmText : "OK";
            },
          },
          cancelText: {
            type: String,
            default: function () {
              return r.c.defaultDialogCancelText ? r.c.defaultDialogCancelText : "Cancel";
            },
          },
          hasInput: Boolean,
          inputAttrs: {
            type: Object,
            default: function () {
              return {};
            },
          },
          onConfirm: { type: Function, default: function () {} },
          closeOnConfirm: { type: Boolean, default: !0 },
          container: {
            type: String,
            default: function () {
              return r.c.defaultContainerElement;
            },
          },
          focusOn: { type: String, default: "confirm" },
          trapFocus: {
            type: Boolean,
            default: function () {
              return r.c.defaultTrapFocus;
            },
          },
          ariaRole: {
            type: String,
            validator: function (e) {
              return ["dialog", "alertdialog"].indexOf(e) >= 0;
            },
          },
          ariaModal: Boolean,
        },
        data: function () {
          return {
            prompt: (this.hasInput && this.inputAttrs.value) || "",
            isActive: !1,
            validationMessage: "",
            isCompositing: !1,
          };
        },
        computed: {
          dialogClass: function () {
            return [this.size, { "has-custom-container": null !== this.container }];
          },
          iconByType: function () {
            switch (this.type) {
              case "is-info":
                return "information";
              case "is-success":
                return "check-circle";
              case "is-warning":
                return "alert";
              case "is-danger":
                return "alert-circle";
              default:
                return null;
            }
          },
          showCancel: function () {
            return this.cancelOptions.indexOf("button") >= 0;
          },
        },
        methods: {
          confirm: function () {
            var e = this;
            if (void 0 !== this.$refs.input) {
              if (this.isCompositing) return;
              if (!this.$refs.input.checkValidity())
                return (
                  (this.validationMessage = this.$refs.input.validationMessage),
                  void this.$nextTick(function () {
                    return e.$refs.input.select();
                  })
                );
            }
            (this.$emit("confirm", this.prompt),
              this.onConfirm(this.prompt, this),
              this.closeOnConfirm && this.close());
          },
          close: function () {
            var e = this;
            ((this.isActive = !1),
              setTimeout(function () {
                (e.$destroy(), Object(d.r)(e.$el));
              }, 150));
          },
        },
        beforeMount: function () {
          var e = this;
          "undefined" != typeof window &&
            this.$nextTick(function () {
              (document.querySelector(e.container) || document.body).appendChild(e.$el);
            });
        },
        mounted: function () {
          var e = this;
          ((this.isActive = !0),
            void 0 === this.inputAttrs.required && this.$set(this.inputAttrs, "required", !0),
            this.$nextTick(function () {
              e.hasInput
                ? e.$refs.input.focus()
                : "cancel" === e.focusOn && e.showCancel
                  ? e.$refs.cancelButton.focus()
                  : e.$refs.confirmButton.focus();
            }));
        },
      };
      var m,
        y = Object(o.a)(
          {
            render: function () {
              var e = this,
                c = e.$createElement,
                t = e._self._c || c;
              return t("transition", { attrs: { name: e.animation } }, [
                e.isActive
                  ? t(
                      "div",
                      {
                        directives: [
                          { name: "trap-focus", rawName: "v-trap-focus", value: e.trapFocus, expression: "trapFocus" },
                        ],
                        staticClass: "dialog modal is-active",
                        class: e.dialogClass,
                        attrs: { role: e.ariaRole, "aria-modal": e.ariaModal },
                      },
                      [
                        t("div", {
                          staticClass: "modal-background",
                          on: {
                            click: function (c) {
                              return e.cancel("outside");
                            },
                          },
                        }),
                        t("div", { staticClass: "modal-card animation-content" }, [
                          e.title
                            ? t("header", { staticClass: "modal-card-head" }, [
                                t("p", { staticClass: "modal-card-title" }, [e._v(e._s(e.title))]),
                              ])
                            : e._e(),
                          t(
                            "section",
                            {
                              staticClass: "modal-card-body",
                              class: { "is-titleless": !e.title, "is-flex": e.hasIcon },
                            },
                            [
                              t("div", { staticClass: "media" }, [
                                e.hasIcon && (e.icon || e.iconByType)
                                  ? t(
                                      "div",
                                      { staticClass: "media-left" },
                                      [
                                        t("b-icon", {
                                          attrs: {
                                            icon: e.icon ? e.icon : e.iconByType,
                                            pack: e.iconPack,
                                            type: e.type,
                                            both: !e.icon,
                                            size: "is-large",
                                          },
                                        }),
                                      ],
                                      1,
                                    )
                                  : e._e(),
                                t("div", { staticClass: "media-content" }, [
                              