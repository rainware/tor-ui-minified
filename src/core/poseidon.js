// Tornado poseidon logic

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
                  t.br_if