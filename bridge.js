(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err2) => function __init() {
    if (err2) throw err2[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err2 = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // node_modules/fflate/esm/browser.js
  function deflateSync(data, opts) {
    return dopt(data, opts || {}, 0, 0);
  }
  function strToU8(str, latin1) {
    if (latin1) {
      var ar_1 = new u8(str.length);
      for (var i2 = 0; i2 < str.length; ++i2)
        ar_1[i2] = str.charCodeAt(i2);
      return ar_1;
    }
    if (te)
      return te.encode(str);
    var l = str.length;
    var ar = new u8(str.length + (str.length >> 1));
    var ai = 0;
    var w = function(v) {
      ar[ai++] = v;
    };
    for (var i2 = 0; i2 < l; ++i2) {
      if (ai + 5 > ar.length) {
        var n = new u8(ai + 8 + (l - i2 << 1));
        n.set(ar);
        ar = n;
      }
      var c = str.charCodeAt(i2);
      if (c < 128 || latin1)
        w(c);
      else if (c < 2048)
        w(192 | c >> 6), w(128 | c & 63);
      else if (c > 55295 && c < 57344)
        c = 65536 + ((c & 1023) << 10) | str.charCodeAt(++i2) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
      else
        w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
    }
    return slc(ar, 0, ai);
  }
  function zipSync(data, opts) {
    if (!opts)
      opts = {};
    var r = /* @__PURE__ */ Object.create(null);
    var files = [];
    fltn(data, "", r, opts);
    var o = 0;
    var tot = 0;
    for (var fn in r) {
      var _a2 = r[fn], file = _a2[0], p = _a2[1];
      var compression = p.level == 0 ? 0 : 8;
      var f = strToU8(fn), s = f.length;
      var com = p.comment, m = com && strToU8(com), ms = m ? m.length : 0;
      var exl = exfl(p.extra);
      if (s > 65535)
        err(11);
      if (ms > 65535)
        err(15);
      var d = compression ? deflateSync(file, p) : file, l = d.length;
      var c = crc();
      c.p(file);
      files.push(mrg(p, {
        size: file.length,
        crc: c.d(),
        c: d,
        f,
        m,
        u: s != fn.length || m && com.length != ms,
        o,
        compression
      }));
      var linc = 30 + s + exl + z64es(file.length, l, -1) + l;
      tot += linc + 46 + s + exl + z64es(file.length, l, o) + ms;
      o += linc;
    }
    var out = new u8(tot + zfl(files.length, o)), oe = o, cdl = tot - o;
    for (var i2 = 0; i2 < files.length; ++i2) {
      var f = files[i2];
      out.set(f.c, wzh(out, f.o, f, f.f, f.u, f.c.length, -1));
      o = wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m);
    }
    wzf(out, o, 0, files.length, cdl, oe);
    return out;
  }
  var u8, u16, i32, fleb, fdeb, clim, freb, _a, fl, revfl, _b, fd, revfd, rev, x, i, hMap, flt, i, i, i, i, fdt, i, flm, fdm, shft, slc, ec, err, wbits, wbits16, hTree, ln, lc, clen, wfblk, wblk, deo, et, dflt, crct, crc, dopt, mrg, wbytes, wbytes8, fltn, te, td, tds, exfl, z64es, wzh, zfl, wzf;
  var init_browser = __esm({
    "node_modules/fflate/esm/browser.js"() {
      u8 = Uint8Array;
      u16 = Uint16Array;
      i32 = Int32Array;
      fleb = new u8([
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        1,
        1,
        1,
        2,
        2,
        2,
        2,
        3,
        3,
        3,
        3,
        4,
        4,
        4,
        4,
        5,
        5,
        5,
        5,
        0,
        /* unused */
        0,
        0,
        /* impossible */
        0
      ]);
      fdeb = new u8([
        0,
        0,
        0,
        0,
        1,
        1,
        2,
        2,
        3,
        3,
        4,
        4,
        5,
        5,
        6,
        6,
        7,
        7,
        8,
        8,
        9,
        9,
        10,
        10,
        11,
        11,
        12,
        12,
        13,
        13,
        /* unused */
        0,
        0
      ]);
      clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
      freb = function(eb, start) {
        var b = new u16(31);
        for (var i2 = 0; i2 < 31; ++i2) {
          b[i2] = start += 1 << eb[i2 - 1];
        }
        var r = new i32(b[30]);
        for (var i2 = 1; i2 < 30; ++i2) {
          for (var j = b[i2]; j < b[i2 + 1]; ++j) {
            r[j] = j - b[i2] << 5 | i2;
          }
        }
        return { b, r };
      };
      _a = freb(fleb, 2);
      fl = _a.b;
      revfl = _a.r;
      fl[28] = 258, revfl[258] = 28;
      _b = freb(fdeb, 0);
      fd = _b.b;
      revfd = _b.r;
      rev = new u16(32768);
      for (i = 0; i < 32768; ++i) {
        x = (i & 43690) >> 1 | (i & 21845) << 1;
        x = (x & 52428) >> 2 | (x & 13107) << 2;
        x = (x & 61680) >> 4 | (x & 3855) << 4;
        rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
      }
      hMap = (function(cd, mb, r) {
        var s = cd.length;
        var i2 = 0;
        var l = new u16(mb);
        for (; i2 < s; ++i2) {
          if (cd[i2])
            ++l[cd[i2] - 1];
        }
        var le = new u16(mb);
        for (i2 = 1; i2 < mb; ++i2) {
          le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
        }
        var co;
        if (r) {
          co = new u16(1 << mb);
          var rvb = 15 - mb;
          for (i2 = 0; i2 < s; ++i2) {
            if (cd[i2]) {
              var sv = i2 << 4 | cd[i2];
              var r_1 = mb - cd[i2];
              var v = le[cd[i2] - 1]++ << r_1;
              for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
                co[rev[v] >> rvb] = sv;
              }
            }
          }
        } else {
          co = new u16(s);
          for (i2 = 0; i2 < s; ++i2) {
            if (cd[i2]) {
              co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
            }
          }
        }
        return co;
      });
      flt = new u8(288);
      for (i = 0; i < 144; ++i)
        flt[i] = 8;
      for (i = 144; i < 256; ++i)
        flt[i] = 9;
      for (i = 256; i < 280; ++i)
        flt[i] = 7;
      for (i = 280; i < 288; ++i)
        flt[i] = 8;
      fdt = new u8(32);
      for (i = 0; i < 32; ++i)
        fdt[i] = 5;
      flm = /* @__PURE__ */ hMap(flt, 9, 0);
      fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
      shft = function(p) {
        return (p + 7) / 8 | 0;
      };
      slc = function(v, s, e) {
        if (s == null || s < 0)
          s = 0;
        if (e == null || e > v.length)
          e = v.length;
        return new u8(v.subarray(s, e));
      };
      ec = [
        "unexpected EOF",
        "invalid block type",
        "invalid length/literal",
        "invalid distance",
        "stream finished",
        "no stream handler",
        ,
        // determined by compression function
        "no callback",
        "invalid UTF-8 data",
        "invalid extra field",
        "date not in range 1980-2099",
        "filename too long",
        "stream finishing",
        "invalid zip data",
        // determined by unknown compression method
        "comment too long"
      ];
      err = function(ind, msg, nt) {
        var e = new Error(msg || ec[ind]);
        e.code = ind;
        if (Error.captureStackTrace)
          Error.captureStackTrace(e, err);
        if (!nt)
          throw e;
        return e;
      };
      wbits = function(d, p, v) {
        v <<= p & 7;
        var o = p / 8 | 0;
        d[o] |= v;
        d[o + 1] |= v >> 8;
      };
      wbits16 = function(d, p, v) {
        v <<= p & 7;
        var o = p / 8 | 0;
        d[o] |= v;
        d[o + 1] |= v >> 8;
        d[o + 2] |= v >> 16;
      };
      hTree = function(d, mb) {
        var t = [];
        for (var i2 = 0; i2 < d.length; ++i2) {
          if (d[i2])
            t.push({ s: i2, f: d[i2] });
        }
        var s = t.length;
        var t2 = t.slice();
        if (s <= 1) {
          var c = s && t[0].s;
          var v = new u8(c + 1);
          v[c] = 1;
          return { t: v, l: 1 };
        }
        t.sort(function(a, b) {
          return a.f - b.f;
        });
        t.push({ s: -1, f: 25001 });
        var l = t[0], r = t[1], i0 = 0, i1 = 1, i22 = 2;
        t[0] = { s: -1, f: l.f + r.f, l, r };
        while (i1 != s - 1) {
          l = t[t[i0].f < t[i22].f ? i0++ : i22++];
          r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
          t[i1++] = { s: -1, f: l.f + r.f, l, r };
        }
        var maxSym = t2[0].s;
        for (var i2 = 1; i2 < s; ++i2) {
          if (t2[i2].s > maxSym)
            maxSym = t2[i2].s;
        }
        var tr = new u16(maxSym + 1);
        var mbt = ln(t[i1 - 1], tr, 0);
        if (mbt > mb) {
          var i2 = 0, dt = 0;
          var lft = mbt - mb, cst = 1 << lft;
          t2.sort(function(a, b) {
            return tr[b.s] - tr[a.s] || a.f - b.f;
          });
          for (; i2 < s; ++i2) {
            var i2_1 = t2[i2].s;
            if (tr[i2_1] > mb) {
              dt += cst - (1 << mbt - tr[i2_1]);
              tr[i2_1] = mb;
            } else
              break;
          }
          dt >>= lft;
          while (dt > 0) {
            var i2_2 = t2[i2].s;
            if (tr[i2_2] < mb)
              dt -= 1 << mb - tr[i2_2]++ - 1;
            else
              ++i2;
          }
          for (; i2 >= 0 && dt; --i2) {
            var i2_3 = t2[i2].s;
            if (tr[i2_3] == mb) {
              --tr[i2_3];
              ++dt;
            }
          }
          mbt = mb;
        }
        return { t: new u8(tr), l: mbt };
      };
      ln = function(n, l, d) {
        return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
      };
      lc = function(c) {
        var s = c.length;
        while (s && !c[--s])
          ;
        var cl = new u16(++s);
        var cli = 0, cln = c[0], cls = 1;
        var w = function(v) {
          cl[cli++] = v;
        };
        for (var i2 = 1; i2 <= s; ++i2) {
          if (c[i2] == cln && i2 != s)
            ++cls;
          else {
            if (!cln && cls > 2) {
              for (; cls > 138; cls -= 138)
                w(32754);
              if (cls > 2) {
                w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
                cls = 0;
              }
            } else if (cls > 3) {
              w(cln), --cls;
              for (; cls > 6; cls -= 6)
                w(8304);
              if (cls > 2)
                w(cls - 3 << 5 | 8208), cls = 0;
            }
            while (cls--)
              w(cln);
            cls = 1;
            cln = c[i2];
          }
        }
        return { c: cl.subarray(0, cli), n: s };
      };
      clen = function(cf, cl) {
        var l = 0;
        for (var i2 = 0; i2 < cl.length; ++i2)
          l += cf[i2] * cl[i2];
        return l;
      };
      wfblk = function(out, pos, dat) {
        var s = dat.length;
        var o = shft(pos + 2);
        out[o] = s;
        out[o + 1] = s >> 8;
        out[o + 2] = out[o] ^ 255;
        out[o + 3] = out[o + 1] ^ 255;
        for (var i2 = 0; i2 < s; ++i2)
          out[o + i2 + 4] = dat[i2];
        return (o + 4 + s) * 8;
      };
      wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
        wbits(out, p++, final);
        ++lf[256];
        var _a2 = hTree(lf, 15), dlt = _a2.t, mlb = _a2.l;
        var _b2 = hTree(df, 15), ddt = _b2.t, mdb = _b2.l;
        var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
        var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
        var lcfreq = new u16(19);
        for (var i2 = 0; i2 < lclt.length; ++i2)
          ++lcfreq[lclt[i2] & 31];
        for (var i2 = 0; i2 < lcdt.length; ++i2)
          ++lcfreq[lcdt[i2] & 31];
        var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
        var nlcc = 19;
        for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc)
          ;
        var flen = bl + 5 << 3;
        var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
        var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
        if (bs >= 0 && flen <= ftlen && flen <= dtlen)
          return wfblk(out, p, dat.subarray(bs, bs + bl));
        var lm, ll, dm, dl;
        wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
        if (dtlen < ftlen) {
          lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
          var llm = hMap(lct, mlcb, 0);
          wbits(out, p, nlc - 257);
          wbits(out, p + 5, ndc - 1);
          wbits(out, p + 10, nlcc - 4);
          p += 14;
          for (var i2 = 0; i2 < nlcc; ++i2)
            wbits(out, p + 3 * i2, lct[clim[i2]]);
          p += 3 * nlcc;
          var lcts = [lclt, lcdt];
          for (var it = 0; it < 2; ++it) {
            var clct = lcts[it];
            for (var i2 = 0; i2 < clct.length; ++i2) {
              var len = clct[i2] & 31;
              wbits(out, p, llm[len]), p += lct[len];
              if (len > 15)
                wbits(out, p, clct[i2] >> 5 & 127), p += clct[i2] >> 12;
            }
          }
        } else {
          lm = flm, ll = flt, dm = fdm, dl = fdt;
        }
        for (var i2 = 0; i2 < li; ++i2) {
          var sym = syms[i2];
          if (sym > 255) {
            var len = sym >> 18 & 31;
            wbits16(out, p, lm[len + 257]), p += ll[len + 257];
            if (len > 7)
              wbits(out, p, sym >> 23 & 31), p += fleb[len];
            var dst = sym & 31;
            wbits16(out, p, dm[dst]), p += dl[dst];
            if (dst > 3)
              wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
          } else {
            wbits16(out, p, lm[sym]), p += ll[sym];
          }
        }
        wbits16(out, p, lm[256]);
        return p + ll[256];
      };
      deo = /* @__PURE__ */ new i32([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
      et = /* @__PURE__ */ new u8(0);
      dflt = function(dat, lvl, plvl, pre, post, st) {
        var s = st.z == null ? dat.length : st.z;
        var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
        var w = o.subarray(pre, o.length - post);
        var lst = st.l;
        var pos = (st.r || 0) & 7, wi = st.w || 0;
        if (lvl) {
          if (pos)
            w[0] = st.r >> 3;
          var opt = deo[lvl - 1];
          var n = opt >> 13, c = opt & 8191;
          var msk_1 = (1 << plvl) - 1;
          var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
          var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
          var hsh = function(i3) {
            return (dat[i3] ^ dat[i3 + 1] << bs1_1 ^ dat[i3 + 2] << bs2_1) & msk_1;
          };
          var syms = new i32(25e3);
          var lf = new u16(288), df = new u16(32);
          var lc_1 = 0, eb = 0, i2 = st.i || 0, li = 0, bs = wi;
          for (; i2 + 2 < s; ++i2) {
            var hv = hsh(i2);
            var imod = i2 & 32767, pimod = head[hv];
            prev[imod] = pimod;
            head[hv] = imod;
            if (wi <= i2) {
              var rem = s - i2;
              if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
                pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i2 - bs, pos);
                li = lc_1 = eb = 0, bs = i2;
                for (var j = 0; j < 286; ++j)
                  lf[j] = 0;
                for (var j = 0; j < 30; ++j)
                  df[j] = 0;
              }
              var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
              if (rem > 2 && hv == hsh(i2 - dif)) {
                var maxn = Math.min(n, rem) - 1;
                var maxd = Math.min(32767, i2);
                var ml = Math.min(258, rem);
                while (dif <= maxd && --ch_1 && imod != pimod) {
                  if (dat[i2 + l] == dat[i2 + l - dif]) {
                    var nl = 0;
                    for (; nl < ml && dat[i2 + nl] == dat[i2 + nl - dif]; ++nl)
                      ;
                    if (nl > l) {
                      l = nl, d = dif;
                      if (nl > maxn)
                        break;
                      var mmd = Math.min(dif, nl - 2);
                      var md = 0;
                      for (var j = 0; j < mmd; ++j) {
                        var ti = i2 - dif + j & 32767;
                        var pti = prev[ti];
                        var cd = ti - pti & 32767;
                        if (cd > md)
                          md = cd, pimod = ti;
                      }
                    }
                  }
                  imod = pimod, pimod = prev[imod];
                  dif += imod - pimod & 32767;
                }
              }
              if (d) {
                syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
                var lin = revfl[l] & 31, din = revfd[d] & 31;
                eb += fleb[lin] + fdeb[din];
                ++lf[257 + lin];
                ++df[din];
                wi = i2 + l;
                ++lc_1;
              } else {
                syms[li++] = dat[i2];
                ++lf[dat[i2]];
              }
            }
          }
          for (i2 = Math.max(i2, wi); i2 < s; ++i2) {
            syms[li++] = dat[i2];
            ++lf[dat[i2]];
          }
          pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i2 - bs, pos);
          if (!lst) {
            st.r = pos & 7 | w[pos / 8 | 0] << 3;
            pos -= 7;
            st.h = head, st.p = prev, st.i = i2;
          }
        } else {
          var z = Math.max(s, wi + lst);
          for (var i2 = wi; i2 < z; i2 += 65535) {
            var e = i2 + 65535;
            if (e >= s) {
              w[pos / 8 | 0] = lst;
              e = s;
            }
            pos = wfblk(w, pos + 1, dat.subarray(i2, e));
          }
          st.i = s;
        }
        return slc(o, 0, pre + shft(pos) + post);
      };
      crct = /* @__PURE__ */ (function() {
        var t = new Int32Array(256);
        for (var i2 = 0; i2 < 256; ++i2) {
          var c = i2, k = 9;
          while (--k)
            c = (c & 1 && -306674912) ^ c >>> 1;
          t[i2] = c;
        }
        return t;
      })();
      crc = function() {
        var c = -1;
        return {
          p: function(d) {
            var cr = c;
            for (var i2 = 0; i2 < d.length; ++i2)
              cr = crct[cr & 255 ^ d[i2]] ^ cr >>> 8;
            c = cr;
          },
          d: function() {
            return ~c;
          }
        };
      };
      dopt = function(dat, opt, pre, post, st) {
        if (!st) {
          st = { l: 1 };
          if (opt.dictionary) {
            var dict = opt.dictionary.subarray(-32768);
            var newDat = new u8(dict.length + dat.length);
            newDat.set(dict);
            newDat.set(dat, dict.length);
            dat = newDat;
            st.w = dict.length;
          }
        }
        return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
      };
      mrg = function(a, b) {
        var o = {};
        for (var k in a)
          o[k] = a[k];
        for (var k in b)
          o[k] = b[k];
        return o;
      };
      wbytes = function(d, b, v) {
        for (; v; ++b)
          d[b] = v, v >>>= 8;
      };
      wbytes8 = function(d, b, v) {
        for (; v; ++b)
          v -= d[b] = v % 256, v /= 256;
      };
      fltn = function(d, p, t, o) {
        for (var k in d) {
          var val = d[k], n = p + k, op = o;
          if (Array.isArray(val))
            op = mrg(o, val[1]), val = val[0];
          if (ArrayBuffer.isView(val))
            t[n] = [val, op];
          else {
            t[n += "/"] = [new u8(0), op];
            fltn(val, n, t, o);
          }
        }
      };
      te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
      td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
      tds = 0;
      try {
        td.decode(et, { stream: true });
        tds = 1;
      } catch (e) {
      }
      exfl = function(ex) {
        var le = 0;
        if (ex) {
          for (var k in ex) {
            var l = ex[k].length;
            le += l + 4;
          }
        }
        if (le > 65535)
          err(9);
        return le;
      };
      z64es = function(su, sc, lh) {
        return Math.max(su, sc, lh) > 4294967295 ? lh < 0 ? 20 : 28 : 0;
      };
      wzh = function(d, b, f, fn, u, c, ce, co) {
        var fl2 = fn.length, col = co && co.length;
        var ex = f.extra, su = f.size;
        if (ex && ex[1])
          err(9);
        wbytes(d, b, ce >= 0 ? 33639248 : 67324752), b += 4;
        if (ce >= 0)
          d[b++] = 20, d[b++] = f.os;
        d[b] = 20, b += 2;
        d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u && 8;
        d[b++] = f.compression, d[b++] = f.compression >> 8;
        var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
        if (y < 0 || y > 119)
          err(10);
        wbytes(d, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
        if (c >= 0) {
          var z64s = z64es(su, c, ce);
          if (z64s) {
            var z64e = new u8(z64s - 4);
            ex = mrg(ex || {}, { 1: z64e });
            wbytes8(z64e, 0, su);
            wbytes8(z64e, 8, c);
            if (ce >= 0) {
              wbytes8(z64e, 16, ce);
              ce = 4294967295;
            }
            su = c = 4294967295;
          }
          wbytes(d, b, f.crc);
          wbytes(d, b + 4, c);
          wbytes(d, b + 8, su);
        }
        wbytes(d, b + 12, fl2);
        wbytes(d, b + 14, exfl(ex)), b += 16;
        if (ce >= 0) {
          wbytes(d, b, col);
          wbytes(d, b + 6, f.attrs);
          wbytes(d, b + 10, ce), b += 14;
        }
        d.set(fn, b);
        b += fl2;
        for (var k in ex) {
          var exf = ex[k], l = exf.length;
          wbytes(d, b, +k);
          wbytes(d, b + 2, l);
          d.set(exf, b + 4), b += 4 + l;
        }
        if (col)
          d.set(co, b), b += col;
        return b;
      };
      zfl = function(c, e) {
        return c > 65535 || e > 4294967295 ? 98 : 22;
      };
      wzf = function(o, b, p, c, d, e) {
        if (c > 65535 || e > 4294967295) {
          wbytes(o, b, 101075792);
          o[b + 4] = 44;
          o[b + 12] = o[b + 14] = 45;
          wbytes8(o, b + 24, c);
          wbytes8(o, b + 32, c);
          wbytes8(o, b + 40, d);
          wbytes8(o, b + 48, e);
          wbytes(o, b + 56, 117853008);
          wbytes8(o, b + 64, b + p);
          o[b + 72] = 1;
          c = 65535, d = e = 4294967295, b += 76;
        }
        wbytes(o, b, 101010256);
        wbytes(o, b + 8, c);
        wbytes(o, b + 10, c);
        wbytes(o, b + 12, d);
        wbytes(o, b + 16, e);
      };
    }
  });

  // web/bridge.js
  var require_bridge = __commonJS({
    "web/bridge.js"() {
      init_browser();
      (function siteStudioWebBridge() {
        "use strict";
        document.documentElement.classList.add("site-studio-web");
        const MB = 1024 * 1024;
        const MAX_TEXT_FILE_BYTES = 64 * MB;
        const MAX_PROJECT_FILE_BYTES = 512 * MB;
        const MAX_PROJECT_SAVE_BYTES = 512 * MB;
        const MAX_AI_OUTPUT_CHARS = 25e4;
        const FOLDER_ASSET_LIMIT = 96 * MB;
        const FOLDER_FILE_LIMIT = 4e3;
        const DB_NAME = "site-studio-web";
        const STORE_NAME = "kv";
        const DIAG_KEY = "site-studio-web-diagnostics";
        const AI_KEY = "site-studio-web-ai";
        const siteConfig = window.SITE_STUDIO_WEB_CONFIG && typeof window.SITE_STUDIO_WEB_CONFIG === "object" ? window.SITE_STUDIO_WEB_CONFIG : {};
        const VERSION = (document.querySelector('meta[name="site-studio-version"]') || {}).content || "";
        const state = {
          files: /* @__PURE__ */ new Map(),
          dataUrls: /* @__PURE__ */ new Map(),
          session: null,
          fontsRaw: "[]",
          db: null,
          dbBroken: false,
          importLabel: ""
        };
        function readDiag() {
          try {
            const parsed = JSON.parse(localStorage.getItem(DIAG_KEY) || "null");
            if (parsed && typeof parsed === "object") {
              return {
                breadcrumbs: Array.isArray(parsed.breadcrumbs) ? parsed.breadcrumbs.slice(-40) : [],
                errors: Array.isArray(parsed.errors) ? parsed.errors.slice(-20) : [],
                noticeShown: Boolean(parsed.noticeShown),
                lastErrorAt: String(parsed.lastErrorAt || "")
              };
            }
          } catch {
          }
          return { breadcrumbs: [], errors: [], noticeShown: true, lastErrorAt: "" };
        }
        let diag = readDiag();
        let pendingNotice = Boolean(diag.lastErrorAt && !diag.noticeShown);
        let diagWriteAt = 0;
        function persistDiag() {
          try {
            localStorage.setItem(DIAG_KEY, JSON.stringify(diag));
            diagWriteAt = Date.now();
          } catch {
          }
        }
        function addBreadcrumb(label, data) {
          const text = String(label || "").trim().slice(0, 200);
          if (!text) return;
          diag.breadcrumbs.push({
            at: (/* @__PURE__ */ new Date()).toISOString(),
            label: text,
            data: data && typeof data === "object" ? data : null
          });
          while (diag.breadcrumbs.length > 40) diag.breadcrumbs.shift();
          if (Date.now() - diagWriteAt > 800) persistDiag();
        }
        function recordError(payload) {
          const now = /* @__PURE__ */ new Date();
          const entry = {
            at: now.toISOString(),
            type: String(payload && payload.type || "error").slice(0, 24),
            message: String(payload && payload.message || "Unknown error").slice(0, 1500),
            stack: String(payload && payload.stack || "").split("\n").slice(0, 22).join("\n").slice(0, 6e3),
            source: String(payload && payload.source || "").slice(0, 300),
            line: Number(payload && payload.line) || 0
          };
          diag.errors.push(entry);
          while (diag.errors.length > 20) diag.errors.shift();
          diag.lastErrorAt = entry.at;
          diag.noticeShown = false;
          persistDiag();
        }
        function stamp(date = /* @__PURE__ */ new Date()) {
          const pad = (value, size = 2) => String(value).padStart(size, "0");
          return date.getFullYear() + pad(date.getMonth() + 1) + pad(date.getDate()) + "-" + pad(date.getHours()) + pad(date.getMinutes()) + pad(date.getSeconds());
        }
        function diagnosticText() {
          const nav = window.navigator || {};
          const scr = window.screen || {};
          const lines = [
            "Site Studio Web diagnostic report",
            "Generated: " + (/* @__PURE__ */ new Date()).toString(),
            "App edition: Web",
            VERSION ? "App version: " + VERSION : "App version: unknown",
            "Address: " + location.origin + location.pathname,
            "Browser: " + String(nav.userAgent || "unknown"),
            "Language: " + String(nav.language || ""),
            "Platform: " + String(nav.platform || ""),
            "Viewport: " + window.innerWidth + " x " + window.innerHeight + " at pixel ratio " + (window.devicePixelRatio || 1),
            "Screen: " + (scr.width || "?") + " x " + (scr.height || "?"),
            "Memory hint: " + (nav.deviceMemory ? nav.deviceMemory + " GB" : "not reported"),
            "Touch points: " + (nav.maxTouchPoints || 0),
            "",
            "Last actions:"
          ];
          if (!diag.breadcrumbs.length) lines.push("  (none recorded)");
          diag.breadcrumbs.forEach((item) => {
            let extra = "";
            try {
              if (item.data) extra = " " + JSON.stringify(item.data).slice(0, 400);
            } catch {
            }
            lines.push("  [" + item.at + "] " + item.label + extra);
          });
          lines.push("");
          lines.push("Recent errors:");
          if (!diag.errors.length) lines.push("  (none recorded)");
          diag.errors.forEach((item) => {
            lines.push("  [" + item.at + "] " + (item.type === "rejection" ? "Unhandled promise rejection" : "Page error"));
            lines.push("    " + item.message);
            if (item.source) lines.push("    Where: " + item.source + (item.line ? ":" + item.line : ""));
            if (item.stack) {
              item.stack.split("\n").forEach((row) => lines.push("    " + row));
            }
          });
          lines.push("");
          lines.push("Notes: page text, project files, images, uploaded fonts and AI keys are not included in this report.");
          return lines.join("\n");
        }
        function downloadBlob(blob, filename) {
          const url = URL.createObjectURL(blob);
          const anchor = document.createElement("a");
          anchor.href = url;
          anchor.download = filename;
          anchor.style.display = "none";
          document.body.appendChild(anchor);
          anchor.click();
          anchor.remove();
          setTimeout(() => URL.revokeObjectURL(url), 3e4);
        }
        function downloadDiagnosticReport() {
          const filename = "site-studio-web-report-" + stamp() + ".txt";
          downloadBlob(new Blob([diagnosticText()], { type: "text/plain;charset=utf-8" }), filename);
          if (diag.lastErrorAt) {
            diag.noticeShown = true;
            persistDiag();
          }
          return filename;
        }
        function normalizePath(value) {
          const raw = String(value == null ? "" : value).replace(/\\/g, "/");
          const absolute = raw.startsWith("/");
          const parts = [];
          raw.split("/").forEach((part) => {
            if (!part || part === ".") return;
            if (part === "..") {
              if (parts.length) parts.pop();
              return;
            }
            parts.push(part);
          });
          return (absolute ? "/" : "") + parts.join("/");
        }
        function keyFor(value) {
          return normalizePath(value).replace(/^\/+/, "");
        }
        function resolvePath(baseDir, relative) {
          const rel = String(relative == null ? "" : relative).replace(/\\/g, "/");
          if (rel.startsWith("/")) return normalizePath(rel);
          return normalizePath(String(baseDir || "") + "/" + rel);
        }
        function dirname(filePath) {
          const value = normalizePath(filePath).replace(/\/+$/, "");
          const index = value.lastIndexOf("/");
          if (index < 0) return "";
          return index === 0 ? "/" : value.slice(0, index);
        }
        function basename(filePath) {
          const value = normalizePath(filePath).replace(/\/+$/, "");
          const index = value.lastIndexOf("/");
          return index < 0 ? value : value.slice(index + 1);
        }
        function extensionOf(value) {
          const name = basename(value);
          const index = name.lastIndexOf(".");
          return index > 0 ? name.slice(index) : "";
        }
        function slugify(value) {
          return String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "website";
        }
        function escapeHtml(value) {
          return String(value || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
        }
        function readFileAsDataUrl(file) {
          return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result || ""));
            reader.onerror = () => reject(reader.error || new Error("Could not read " + (file && file.name ? file.name : "file")));
            reader.readAsDataURL(file);
          });
        }
        function pickFiles({ accept = "", multiple = false, directory = false } = {}) {
          return new Promise((resolve) => {
            const input = document.createElement("input");
            input.type = "file";
            if (accept) input.accept = accept;
            input.multiple = Boolean(multiple || directory);
            if (directory) {
              input.webkitdirectory = true;
              input.setAttribute("webkitdirectory", "");
            }
            input.style.position = "fixed";
            input.style.left = "-10000px";
            input.style.top = "0";
            input.setAttribute("aria-hidden", "true");
            document.body.appendChild(input);
            let done = false;
            const finish = (files) => {
              if (done) return;
              done = true;
              input.remove();
              resolve(Array.isArray(files) ? files : []);
            };
            input.addEventListener("change", () => finish(Array.from(input.files || [])));
            input.addEventListener("cancel", () => finish([]));
            input.click();
          });
        }
        function rankHtmlPath(relative) {
          const parts = String(relative || "").replace(/\\/g, "/").split("/").filter(Boolean).slice(1);
          const depth = String(Math.max(0, parts.length - 1)).padStart(2, "0");
          const base = (parts[parts.length - 1] || "").toLowerCase();
          const isIndex = /^index\.html?$/.test(base) ? "0" : "1";
          return depth + "-" + isIndex + "-" + parts.join("/").toLowerCase();
        }
        function commonDirOf(relatives) {
          const toParts = (relative) => String(relative || "").replace(/\\/g, "/").split("/").filter(Boolean).slice(0, -1);
          let common = toParts(relatives[0]);
          for (const relative of relatives.slice(1)) {
            const dir = toParts(relative);
            while (common.length && !(dir.length >= common.length && common.every((part, index) => part.toLowerCase() === dir[index].toLowerCase()))) {
              common.pop();
            }
            if (!common.length) break;
          }
          return common;
        }
        async function prepareFolder(fileList) {
          const entries = [];
          const files = Array.from(fileList || []);
          state.files.clear();
          state.dataUrls.clear();
          state.importLabel = "";
          if (files.length > FOLDER_FILE_LIMIT) {
            return { error: "That folder has too many files to import safely (over " + FOLDER_FILE_LIMIT + ")." };
          }
          for (const file of files) {
            const relative = String(file.webkitRelativePath || file.name || "").replace(/\\/g, "/").replace(/^\/+/, "");
            if (!relative) continue;
            const segments = relative.split("/").filter(Boolean);
            if (segments.some((part) => part.startsWith(".") || part === "node_modules" || part === "__MACOSX")) continue;
            entries.push({ file, relative, path: "/" + relative });
            state.files.set(keyFor(relative), file);
          }
          if (!entries.length) return { error: "That folder did not contain any readable files." };
          const firstParts = entries[0].relative.split("/").filter(Boolean);
          const top = firstParts.length > 1 ? firstParts[0] : entries[0].relative.replace(/\.html?$/i, "");
          const htmlEntries = entries.filter((entry) => /\.html?$/i.test(entry.relative)).filter((entry) => {
            const depth = entry.relative.split("/").filter(Boolean).length - (firstParts.length > 1 ? 2 : 1);
            return depth <= 5;
          }).sort((a, b) => rankHtmlPath(a.relative).localeCompare(rankHtmlPath(b.relative))).slice(0, 250);
          let root = top ? "/" + top : "/";
          if (htmlEntries.length) {
            const common = commonDirOf(htmlEntries.map((entry) => entry.relative));
            if (common.length) {
              root = "/" + common.join("/");
              state.importLabel = common[common.length - 1];
            }
          }
          if (!state.importLabel) state.importLabel = top || "website";
          if (!htmlEntries.length) return { error: "No .html files were found in that folder.", root };
          const assetPattern = /\.(?:png|jpe?g|gif|webp|avif|bmp|svg|ico|woff2?|ttf|otf|eot|mp4|webm|ogv|mp3|wav|ogg|pdf)$/i;
          let loadedBytes = 0;
          state.dataUrls.clear();
          for (const entry of entries) {
            if (!assetPattern.test(entry.relative)) continue;
            const size = Number(entry.file.size) || 0;
            if (loadedBytes + size > FOLDER_ASSET_LIMIT) continue;
            try {
              const dataUrl = await readFileAsDataUrl(entry.file);
              state.dataUrls.set(keyFor(entry.relative), dataUrl);
              loadedBytes += size;
            } catch {
            }
          }
          return { root, files: htmlEntries.map((entry) => entry.path), count: htmlEntries.length };
        }
        function openDb() {
          if (state.db) return Promise.resolve(state.db);
          if (state.dbBroken || !("indexedDB" in window)) return Promise.reject(new Error("IndexedDB is not available"));
          return new Promise((resolve, reject) => {
            let request;
            try {
              request = indexedDB.open(DB_NAME, 1);
            } catch (error) {
              reject(error);
              return;
            }
            request.onupgradeneeded = () => {
              const db = request.result;
              if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
            };
            request.onsuccess = () => {
              state.db = request.result;
              state.db.onversionchange = () => {
                try {
                  state.db.close();
                } catch {
                }
                state.db = null;
              };
              resolve(state.db);
            };
            request.onerror = () => reject(request.error || new Error("Could not open browser storage"));
            request.onblocked = () => reject(new Error("Browser storage is blocked by another tab"));
          });
        }
        function idbGet(key) {
          return openDb().then(
            (db) => new Promise((resolve, reject) => {
              const tx = db.transaction(STORE_NAME, "readonly");
              const request = tx.objectStore(STORE_NAME).get(key);
              request.onsuccess = () => resolve(request.result);
              request.onerror = () => reject(request.error || new Error("Could not read browser storage"));
              tx.onabort = () => reject(tx.error || new Error("Could not read browser storage"));
            })
          );
        }
        function idbSet(key, value) {
          return openDb().then(
            (db) => new Promise((resolve, reject) => {
              const tx = db.transaction(STORE_NAME, "readwrite");
              tx.objectStore(STORE_NAME).put(value, key);
              tx.oncomplete = () => resolve(true);
              tx.onerror = () => reject(tx.error || new Error("Could not save to browser storage"));
              tx.onabort = () => reject(tx.error || new Error("Browser storage is full or unavailable"));
            })
          );
        }
        function localStorageKey(key) {
          return "site-studio-web-" + key;
        }
        async function storageGet(key) {
          if (!state.dbBroken) {
            try {
              return await idbGet(key);
            } catch (error) {
              state.dbBroken = true;
              addBreadcrumb("Browser database unavailable: " + String(error && error.message || error).slice(0, 120));
            }
          }
          try {
            const raw = localStorage.getItem(localStorageKey(key));
            return raw == null ? void 0 : JSON.parse(raw);
          } catch {
            return void 0;
          }
        }
        async function storageSet(key, value) {
          if (!state.dbBroken) {
            try {
              await idbSet(key, value);
              return true;
            } catch (error) {
              if (error && error.name && error.name !== "QuotaExceededError") state.dbBroken = true;
              const message = String(error && error.message || error || "Storage failed");
              if (/quota|full|space/i.test(message) || error && error.name === "QuotaExceededError") throw error;
            }
          }
          try {
            localStorage.setItem(localStorageKey(key), JSON.stringify(value));
            return true;
          } catch (error) {
            throw error || new Error("Browser storage is full");
          }
        }
        let lastStorageEventAt = 0;
        function notifyStorageError(error) {
          const message = String(error && error.message || error || "Storage failed").slice(0, 180);
          addBreadcrumb("Storage problem: " + message);
          persistDiag();
          if (Date.now() - lastStorageEventAt < 4e3) return;
          lastStorageEventAt = Date.now();
          try {
            window.dispatchEvent(new CustomEvent("site-studio-storage-error", { detail: { message } }));
          } catch {
          }
        }
        function sanitizePageFilename(name, index) {
          let base = basename(String(name || "")).replace(/[^A-Za-z0-9._-]+/g, "-");
          if (!base) base = index === 0 ? "index.html" : "page-" + (index + 1) + ".html";
          if (!/\.html?$/i.test(base)) base += ".html";
          return base;
        }
        function normalizePages(payload) {
          const input = payload && Array.isArray(payload.pages) && payload.pages.length ? payload.pages : [{ html: payload && payload.html, css: payload && payload.css, title: payload && payload.title, filename: "index.html" }];
          const used = /* @__PURE__ */ new Set();
          return input.map((page, index) => {
            let filename = sanitizePageFilename(page.filename, index);
            if (used.has(filename.toLowerCase())) {
              const ext = extensionOf(filename);
              let counter = 2;
              let candidate = filename.slice(0, filename.length - ext.length) + "-" + counter++ + ext;
              while (used.has(candidate.toLowerCase())) candidate = filename.slice(0, filename.length - ext.length) + "-" + counter++ + ext;
              filename = candidate;
            }
            used.add(filename.toLowerCase());
            return {
              html: String(page.html || ""),
              css: String(page.css || ""),
              title: page.title || "Untitled page",
              filename,
              scripts: normalizeScripts(page.scripts)
            };
          });
        }
        const MAX_PAGE_SCRIPTS = 16;
        const MAX_SCRIPT_CHARS = 512 * 1024;
        const MAX_PAGE_SCRIPT_CHARS = 1536 * 1024;
        function normalizeScripts(raw) {
          if (!Array.isArray(raw)) return [];
          const scripts = [];
          let total = 0;
          for (const item of raw) {
            if (!item || typeof item !== "object") continue;
            const code = String(item.code == null ? "" : item.code);
            if (!code.trim() || code.length > MAX_SCRIPT_CHARS) continue;
            if (scripts.length >= MAX_PAGE_SCRIPTS || total + code.length > MAX_PAGE_SCRIPT_CHARS) break;
            let name = basename(String(item.name || "script.js")).replace(/[^A-Za-z0-9._-]+/g, "-").slice(0, 80) || "script.js";
            if (!/\.[a-z0-9]+$/i.test(name)) name += ".js";
            scripts.push({ name, code });
            total += code.length;
          }
          return scripts;
        }
        function uniqueScriptName(name, used) {
          let base = basename(String(name || "script.js")).replace(/[^A-Za-z0-9._-]+/g, "_") || "script.js";
          if (!/\.[a-z0-9]+$/i.test(base)) base += ".js";
          let candidate = base;
          let counter = 2;
          while (used.has(candidate.toLowerCase())) {
            const index = base.lastIndexOf(".");
            const ext = index > 0 ? base.slice(index) : "";
            candidate = (ext ? base.slice(0, index) : base) + "-" + counter++ + ext;
          }
          used.add(candidate.toLowerCase());
          return candidate;
        }
        function buildDocument({ title, css, html, mode, cssHref, scripts }) {
          const safeTitle = escapeHtml(title || "My Website");
          const href = String(cssHref || "styles.css").replace(/"/g, "&quot;");
          const styleBlock = mode === "single" ? "<style>\n" + css + "\n</style>" : '<link rel="stylesheet" href="' + href + '">';
          const scriptBlock = (Array.isArray(scripts) ? scripts : []).map((script) => {
            if (script && script.src) return '<script src="' + String(script.src).replace(/"/g, "&quot;") + '"><\/script>';
            const code = String(script && script.code || "").replace(/<\/script/gi, "<\\/script");
            return code ? "<script>\n" + code + "\n<\/script>" : "";
          }).filter(Boolean).join("\n");
          return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' + safeTitle + "</title>\n" + styleBlock + "\n</head>\n<body>\n" + html + "\n" + (scriptBlock ? scriptBlock + "\n" : "") + "</body>\n</html>\n";
        }
        const EXT_BY_MIME = {
          "image/png": "png",
          "image/jpeg": "jpg",
          "image/jpg": "jpg",
          "image/gif": "gif",
          "image/webp": "webp",
          "image/avif": "avif",
          "image/bmp": "bmp",
          "image/svg+xml": "svg",
          "image/x-icon": "ico",
          "image/vnd.microsoft.icon": "ico",
          "font/woff": "woff",
          "font/woff2": "woff2",
          "font/ttf": "ttf",
          "font/otf": "otf",
          "application/font-woff": "woff",
          "application/font-woff2": "woff2",
          "application/x-font-ttf": "ttf",
          "application/x-font-opentype": "otf",
          "video/mp4": "mp4",
          "video/webm": "webm",
          "video/ogg": "ogv",
          "audio/mpeg": "mp3",
          "audio/wav": "wav",
          "audio/ogg": "ogg",
          "application/pdf": "pdf",
          "text/css": "css",
          "text/plain": "txt"
        };
        function extensionForMime(mime) {
          return EXT_BY_MIME[String(mime || "").toLowerCase().split(";")[0].trim()] || "bin";
        }
        function forEachDataUrl(text, callback) {
          const re = /data:([a-z0-9.+-]+\/[a-z0-9.+-]+)((?:;[a-z0-9=.+-]+)*),/gi;
          let match;
          while (match = re.exec(text)) {
            const params = match[2] || "";
            const isBase64 = /(?:^|;)base64(?:;|$)/i.test(params);
            const start = re.lastIndex;
            const payloadMatch = (isBase64 ? /^[a-z0-9+/=]+/i : /^[^"'()\s]+/).exec(text.slice(start));
            if (!payloadMatch) continue;
            const payload = payloadMatch[0];
            const end = start + payload.length;
            re.lastIndex = end;
            callback({
              raw: text.slice(match.index, end),
              mime: match[1].toLowerCase(),
              isBase64,
              payload
            });
          }
        }
        function decodeBase64(value) {
          const binary = atob(value);
          const bytes = new Uint8Array(binary.length);
          for (let index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
          return bytes;
        }
        function rewriteUrls(text, map) {
          if (!text || !map.size) return text;
          let out = "";
          let last = 0;
          forEachDataUrl(text, (record) => {
            const replacement = map.get(record.raw);
            if (!replacement) return;
            const start = text.indexOf(record.raw, last);
            if (start < 0) return;
            out += text.slice(last, start) + replacement;
            last = start + record.raw.length;
          });
          let result = out + text.slice(last);
          map.forEach((replacement, key) => {
            if (key.startsWith("blob:")) result = result.split(key).join(replacement);
          });
          return result;
        }
        async function buildFolderAssets(pages) {
          const texts = pages.map((page) => page.html + "\n" + page.css);
          const combined = texts.join("\n");
          const map = /* @__PURE__ */ new Map();
          const missing = [];
          let copied = 0;
          let assetIndex = 0;
          const records = [];
          texts.forEach((text) => forEachDataUrl(text, (record) => records.push(record)));
          for (const record of records) {
            if (map.has(record.raw)) continue;
            let bytes;
            try {
              bytes = record.isBase64 ? decodeBase64(record.payload) : new TextEncoder().encode(decodeURIComponent(record.payload));
            } catch {
              missing.push("data asset");
              continue;
            }
            const name = "assets/asset-" + ++assetIndex + "." + extensionForMime(record.mime);
            map.set(record.raw, name);
            copied++;
            record.__name = name;
            record.__bytes = bytes;
          }
          const blobUrls = new Set((combined.match(/blob:[a-z0-9:/.+-]+/gi) || []).map((value) => value.replace(/[.,;]+$/, "")));
          const blobFiles = [];
          for (const url of blobUrls) {
            try {
              const response = await fetch(url);
              if (!response.ok) throw new Error("Blob missing");
              const bytes = new Uint8Array(await response.arrayBuffer());
              const mime = response.headers.get("content-type") || "application/octet-stream";
              const name = "assets/asset-" + ++assetIndex + "." + extensionForMime(mime);
              map.set(url, name);
              blobFiles.push({ name, bytes });
              copied++;
            } catch {
              missing.push(url);
            }
          }
          const siteAssetUrls = Array.from(new Set(combined.match(/site-asset:\/\/[a-z0-9/_-]+/gi) || []));
          siteAssetUrls.forEach((url) => missing.push(url));
          return { map, missing, copied, records, blobFiles };
        }
        async function saveBlob(blob, filename, { description = "File", accept = null } = {}) {
          if (typeof window.showSaveFilePicker === "function") {
            try {
              const types = accept ? [{ description, accept }] : void 0;
              const handle = await window.showSaveFilePicker({ suggestedName: filename, types });
              const writable = await handle.createWritable();
              await writable.write(blob);
              await writable.close();
              const savedName = handle.name || filename;
              return { ok: true, path: savedName, filename: savedName };
            } catch (error) {
              if (error && (error.name === "AbortError" || /abort/i.test(String(error.message || "")))) {
                return { ok: false, canceled: true };
              }
              if (error && (error.name === "SecurityError" || error.name === "NotAllowedError")) {
                downloadBlob(blob, filename);
                return { ok: true, path: filename, filename, downloaded: true };
              }
              throw error;
            }
          }
          downloadBlob(blob, filename);
          return { ok: true, path: filename, filename, downloaded: true };
        }
        async function exportSite(payload) {
          const pages = normalizePages(payload);
          const mode = payload && payload.mode === "single" ? "single" : "folder";
          if (mode === "single") {
            const page = pages[0];
            const document2 = buildDocument({
              title: page.title,
              css: page.css,
              html: page.html,
              mode: "single",
              scripts: (page.scripts || []).map((script) => ({ code: script.code }))
            });
            const filename = slugify(page.title) + ".html";
            const saved = await saveBlob(new Blob([document2], { type: "text/html;charset=utf-8" }), filename, {
              description: "HTML file",
              accept: { "text/html": [".html"] }
            });
            if (!saved.ok) return saved;
            return { ...saved, folder: saved.path, copied: 0, missing: [], pages: 1 };
          }
          showProgress("Packing website files...");
          try {
            const { map, missing, copied, records, blobFiles } = await buildFolderAssets(pages);
            const files = {};
            const usedScriptNames = /* @__PURE__ */ new Set();
            for (const page of pages) {
              const html = rewriteUrls(page.html, map);
              const css = rewriteUrls(page.css, map);
              const cssHref = page.filename === "index.html" ? "styles.css" : page.filename.replace(/\.html?$/i, ".css");
              const scriptSrcs = [];
              for (const script of page.scripts || []) {
                const name = uniqueScriptName(script.name, usedScriptNames);
                const scriptPath = "assets/" + name;
                files[scriptPath] = strToU8(script.code);
                scriptSrcs.push(scriptPath);
              }
              const document2 = buildDocument({
                title: page.title,
                css,
                html,
                mode: "folder",
                cssHref,
                scripts: scriptSrcs.map((src) => ({ src }))
              });
              files[page.filename] = strToU8(document2);
              files[cssHref] = strToU8(css);
            }
            const seen = /* @__PURE__ */ new Set();
            for (const record of records) {
              if (!record.__name || seen.has(record.__name)) continue;
              seen.add(record.__name);
              files[record.__name] = record.__bytes;
            }
            for (const item of blobFiles) {
              if (!item.name || seen.has(item.name)) continue;
              seen.add(item.name);
              files[item.name] = item.bytes;
            }
            const zipped = zipSync(files, { level: 0 });
            const zipName = slugify(pages[0].title || "website") + "-website.zip";
            const saved = await saveBlob(new Blob([zipped], { type: "application/zip" }), zipName, {
              description: "Website files (ZIP)",
              accept: { "application/zip": [".zip"] }
            });
            if (!saved.ok) return saved;
            return { ...saved, folder: saved.path, copied, missing, pages: pages.length };
          } finally {
            hideProgress();
          }
        }
        function showProgress(text) {
          const loading = document.getElementById("loading");
          const label = document.getElementById("loading-text");
          if (label) label.textContent = text || "Working...";
          if (loading) loading.classList.remove("hidden");
        }
        function hideProgress() {
          const loading = document.getElementById("loading");
          if (loading) loading.classList.add("hidden");
        }
        function readSavedAi() {
          try {
            const parsed = JSON.parse(localStorage.getItem(AI_KEY) || "null");
            if (parsed && typeof parsed === "object") {
              return {
                endpoint: String(parsed.endpoint || ""),
                model: String(parsed.model || ""),
                apiKey: String(parsed.apiKey || "")
              };
            }
          } catch {
          }
          return null;
        }
        function siteAiConfig() {
          const ai = siteConfig && siteConfig.ai && typeof siteConfig.ai === "object" ? siteConfig.ai : null;
          if (!ai) return null;
          return { endpoint: String(ai.endpoint || ""), model: String(ai.model || "") };
        }
        function webAiLoad() {
          const stored = readSavedAi();
          const site = siteAiConfig();
          const base = stored || (site ? { endpoint: site.endpoint, model: site.model, apiKey: "" } : { endpoint: "", model: "", apiKey: "" });
          return {
            endpoint: base.endpoint,
            model: base.model,
            apiKey: base.apiKey,
            configured: Boolean(base.endpoint && base.model),
            managed: !stored && Boolean(site && site.endpoint && site.model)
          };
        }
        function normalizeAiEndpoint(value) {
          let endpoint = String(value || "").trim();
          if (!endpoint) return { error: "Enter the AI endpoint URL first." };
          if (endpoint.startsWith("/")) {
            if (endpoint.startsWith("//")) return { error: "Use an https:// address or a same-site path such as /api/ai." };
          } else {
            let url;
            try {
              url = new URL(endpoint);
            } catch {
              return { error: "That AI endpoint is not a valid URL." };
            }
            const local = /^(localhost|127\.0\.0\.1|\[::1\])$/i.test(url.hostname);
            if (url.protocol === "http:" && !local) {
              return { error: "Use an https:// AI endpoint so the browser does not block the request." };
            }
            if (url.protocol !== "https:" && !(url.protocol === "http:" && local)) {
              return { error: "Use an https:// AI endpoint." };
            }
          }
          if (endpoint.startsWith("/")) {
            if (/\/v1\/?$/i.test(endpoint)) endpoint = endpoint.replace(/\/+$/, "") + "/chat/completions";
            return { endpoint };
          }
          if (/\/v1\/?$/i.test(endpoint)) endpoint = endpoint.replace(/\/+$/, "") + "/chat/completions";
          return { endpoint };
        }
        function webAiSave(config) {
          const normalized = normalizeAiEndpoint(config && config.endpoint);
          if (normalized.error) return { ok: false, error: normalized.error };
          const model = String(config && config.model || "").trim();
          if (!model) return { ok: false, error: "Enter the model ID your AI service expects." };
          const apiKey = String(config && config.apiKey || "").trim();
          if (apiKey.length > 8e3) return { ok: false, error: "That API key is unexpectedly long. Check it and try again." };
          try {
            localStorage.setItem(AI_KEY, JSON.stringify({ endpoint: normalized.endpoint, model, apiKey }));
            return { ok: true };
          } catch {
            return { ok: false, error: "The browser blocked saving the AI connection. Check that site storage is allowed." };
          }
        }
        function extractAiText(data) {
          if (!data) return "";
          if (typeof data === "string") return data;
          const choice = Array.isArray(data.choices) && data.choices[0] ? data.choices[0] : null;
          if (choice) {
            const message = choice.message || choice.delta || {};
            const content = message.content != null ? message.content : choice.text;
            if (typeof content === "string") return content;
            if (Array.isArray(content)) {
              return content.map((part) => {
                if (typeof part === "string") return part;
                return part && typeof part.text === "string" ? part.text : "";
              }).join("");
            }
          }
          if (typeof data.output_text === "string") return data.output_text;
          if (typeof data.text === "string") return data.text;
          return "";
        }
        function aiErrorFromBody(text) {
          try {
            const parsed = JSON.parse(text);
            if (parsed && parsed.error) {
              if (typeof parsed.error === "string") return parsed.error;
              if (typeof parsed.error.message === "string") return parsed.error.message;
            }
            if (parsed && typeof parsed.message === "string") return parsed.message;
          } catch {
          }
          return String(text || "").replace(/\s+/g, " ").trim().slice(0, 240);
        }
        async function webAiRun(payload) {
          const current = webAiLoad();
          if (!current.configured) {
            return {
              ok: false,
              error: "AI is not connected yet. Open the AI panel, enter an OpenAI-compatible endpoint and model, then save the connection."
            };
          }
          const normalized = normalizeAiEndpoint(current.endpoint);
          if (normalized.error) return { ok: false, error: normalized.error };
          const model = String(current.model || payload && payload.model || "").trim();
          const prompt = String(payload && payload.prompt || "").trim();
          if (!model) return { ok: false, error: "Enter a model for the AI service." };
          if (!prompt) return { ok: false, error: "The AI prompt is empty." };
          if (prompt.length > 2e5) return { ok: false, error: "That page is too large to send to the AI safely. Try a smaller selection." };
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 12e4);
          const headers = { "Content-Type": "application/json" };
          if (current.apiKey) headers.Authorization = "Bearer " + current.apiKey;
          try {
            const response = await fetch(normalized.endpoint, {
              method: "POST",
              headers,
              body: JSON.stringify({
                model,
                messages: [{ role: "user", content: prompt }],
                stream: false
              }),
              signal: controller.signal
            });
            const bodyText = await response.text();
            if (!response.ok) {
              const detail = aiErrorFromBody(bodyText);
              return {
                ok: false,
                error: "The AI service returned " + response.status + (detail ? ": " + detail : ".")
              };
            }
            let data;
            try {
              data = JSON.parse(bodyText);
            } catch {
              return { ok: false, error: "The AI service sent a reply that was not valid JSON. Check that the endpoint is OpenAI-compatible." };
            }
            const answer = extractAiText(data);
            if (!answer || !String(answer).trim()) {
              return { ok: false, error: "The AI service returned no text." };
            }
            if (answer.length > MAX_AI_OUTPUT_CHARS) {
              return { ok: false, error: "The AI answer was too large to preview safely. Try a smaller selection or a more specific instruction." };
            }
            return { ok: true, text: answer };
          } catch (error) {
            if (error && error.name === "AbortError") {
              return { ok: false, error: "The AI request timed out after 2 minutes." };
            }
            return {
              ok: false,
              error: "Could not reach the AI service. Check the endpoint and API key, and that the service allows requests from this website (CORS)."
            };
          } finally {
            clearTimeout(timer);
          }
        }
        const api = {
          isWeb: true,
          smoke: null,
          ready: (async () => {
            try {
              const fonts = await storageGet("fonts");
              if (typeof fonts === "string") state.fontsRaw = fonts;
            } catch (error) {
              addBreadcrumb("Could not read uploaded fonts: " + String(error && error.message || error).slice(0, 120));
            }
            try {
              const saved = await storageGet("session");
              if (saved && typeof saved === "object" && !Array.isArray(saved)) state.session = saved;
            } catch (error) {
              addBreadcrumb("Could not read last session: " + String(error && error.message || error).slice(0, 120));
            }
          })(),
          loadStoredFonts: () => state.fontsRaw,
          persistStoredFonts: (raw) => {
            state.fontsRaw = String(raw || "[]");
            return storageSet("fonts", state.fontsRaw).then(() => true).catch((error) => {
              notifyStorageError(error);
              return false;
            });
          },
          webStorageLoad: async () => state.session || {},
          webStorageStore: async (data) => {
            state.session = data;
            try {
              await storageSet("session", data);
            } catch (error) {
              notifyStorageError(error);
            }
            return data;
          },
          webAiLoad,
          webAiSave,
          aiRun: (payload) => webAiRun(payload),
          onAiChunk: null,
          openHtml: async () => {
            const files = await pickFiles({ accept: ".html,.htm,text/html", multiple: false });
            if (!files.length) return null;
            const file = files[0];
            if (Number(file.size) > MAX_TEXT_FILE_BYTES) {
              throw new Error("That HTML file is too large (over " + Math.round(MAX_TEXT_FILE_BYTES / MB) + " MB).");
            }
            return { file: file.name, dir: "", html: await file.text() };
          },
          openFolder: async () => {
            const files = await pickFiles({ directory: true, multiple: true });
            if (!files.length) return null;
            return prepareFolder(files);
          },
          readText: async (filePath) => {
            const key = keyFor(filePath);
            const file = state.files.get(key);
            if (!file) throw new Error("That file is not available in the selected folder.");
            if (Number(file.size) > MAX_TEXT_FILE_BYTES) {
              throw new Error("That file is too large (" + Math.ceil(Number(file.size) / MB) + " MB). The limit is " + Math.round(MAX_TEXT_FILE_BYTES / MB) + " MB.");
            }
            return file.text();
          },
          fetchText: async (url) => {
            if (typeof url !== "string" || !/^https?:\/\//i.test(url)) return null;
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 12e3);
            try {
              const response = await fetch(url, { signal: controller.signal, mode: "cors", cache: "no-store" });
              if (!response.ok) return null;
              const text = await response.text();
              if (text.length > MAX_TEXT_FILE_BYTES) return null;
              return text;
            } catch {
              return null;
            } finally {
              clearTimeout(timer);
            }
          },
          saveProject: async (data, name) => {
            if (typeof data !== "string") return { ok: false, error: "The project data could not be prepared for saving." };
            if (new Blob([data]).size > MAX_PROJECT_SAVE_BYTES) {
              return {
                ok: false,
                error: "This project is too large to save safely (over " + Math.round(MAX_PROJECT_SAVE_BYTES / MB) + " MB). Remove some very large images or fonts first."
              };
            }
            const filename = slugify(name || "website") + ".gjs";
            return saveBlob(new Blob([data], { type: "application/json;charset=utf-8" }), filename, {
              description: "Site Studio project",
              accept: { "application/json": [".gjs", ".json"] }
            });
          },
          openProject: async () => {
            const files = await pickFiles({ accept: ".gjs,.json,application/json", multiple: false });
            if (!files.length) return null;
            const file = files[0];
            if (Number(file.size) > MAX_PROJECT_FILE_BYTES) {
              throw new Error(
                "That project file is too large (" + Math.ceil(Number(file.size) / MB) + " MB). The limit is " + Math.round(MAX_PROJECT_FILE_BYTES / MB) + " MB."
              );
            }
            return { file: file.name, data: await file.text() };
          },
          exportSite,
          assetUrl: (absolutePath) => {
            const value = String(absolutePath || "");
            if (/^data:/i.test(value)) return value;
            return state.dataUrls.get(keyFor(value)) || "";
          },
          resolvePath,
          dirname,
          basename,
          showItem: async () => {
          },
          openExternal: (target) => {
            const value = String(target || "").trim();
            if (!/^(https?:|mailto:|tel:)/i.test(value)) return false;
            try {
              window.open(value, "_blank", "noopener,noreferrer");
              return true;
            } catch {
              return false;
            }
          },
          reportRendererError: async (payload) => {
            recordError(payload);
            return { ok: true };
          },
          crashBreadcrumb: (label, data) => addBreadcrumb(label, data),
          webCrashNotice: () => {
            if (!pendingNotice) return false;
            pendingNotice = false;
            diag.noticeShown = true;
            persistDiag();
            return true;
          },
          downloadDiagnosticReport,
          onMenu: () => () => {
          },
          cwd: () => ""
        };
        window.api = api;
        window.__siteStudioWeb = api;
        window.addEventListener("pagehide", () => persistDiag());
      })();
    }
  });
  require_bridge();
})();
