/**
 * EDS Sekolah Terpadu — Klien API GAS Turbo2 (Batcher, SWR 30 dtk, Dedupe, Epoch, _sesudah)
 * Standar: gas-scale-turbo2 §4.1–§4.2 & gas-pro-api (POST text/plain anti-CORS)
 */
(function () {
  'use strict';

  const CFG = window.EDS_CONFIG || {};
  const BACA = {
    'app.boot': 1,
    'eds.bundle': 1,
    'users.list': 1,
    'audit.list': 1,
    'system.backup': 1
  };

  function debounce(fn, ms) {
    let t;
    return function () {
      const a = arguments;
      const s = this;
      clearTimeout(t);
      t = setTimeout(() => fn.apply(s, a), ms);
    };
  }

  function hashStr(d) {
    const s = JSON.stringify(d);
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return h;
  }

  function jeda(ms) {
    return new Promise((ok) => setTimeout(ok, ms));
  }

  class ApiError extends Error {
    constructor(code, message, fields) {
      super(message || 'Terjadi kesalahan.');
      this.name = 'ApiError';
      this.code = code || 'SERVER';
      this.fields = fields || null;
    }
  }

  const ProgressBar = {
    n: 0,
    el: null,
    mulai() {
      this.n++;
      if (!this.el) this.el = document.getElementById('topProgress');
      if (this.el) this.el.classList.add('is-active');
    },
    selesai() {
      this.n = Math.max(0, this.n - 1);
      if (this.n === 0 && this.el) this.el.classList.remove('is-active');
    }
  };

  const API = {
    token: '',
    uid: '',
    mode: 'server', // 'server' | 'demo'
    lastMs: 0,
    lastCached: false,
    versiServer: '',
    putus: false,
    onAuthExpired: null,
    onRefreshNeeded: null,
    onTelemetry: null,

    panggil(action, payload, opts) {
      const o = opts || {};
      const self = this;
      const req = {
        action: action,
        token: this.token,
        payload: Object.assign({}, payload || {})
      };
      if (o.sesudah) req.payload._sesudah = o.sesudah;
      if (!o.diam) ProgressBar.mulai();

      return this._kirim(req, o, 0).then((res) => {
        if (!o.diam) ProgressBar.selesai();
        if (res.tokenBaru) {
          self.token = res.tokenBaru;
          if (self.onTokenUpdate) self.onTokenUpdate(res.tokenBaru);
        }
        if (res.ms != null) self.lastMs = res.ms;
        self.lastCached = !!res.cached;
        if (res.v) self.versiServer = res.v;
        if (self.onTelemetry) self.onTelemetry({ ms: self.lastMs, cached: self.lastCached, v: self.versiServer, action });

        if (!res.ok) {
          const er = res.error || {};
          if (er.code === 'AUTH_REQUIRED' && action !== 'auth.login' && self.onAuthExpired) {
            self.onAuthExpired(er.message);
          }
          throw new ApiError(er.code, er.message, er.fields);
        }

        if (!BACA[action] && action !== 'batch' && action !== 'auth.login' && action !== 'auth.logout') {
          Data.setelahTulis(o.sesudah, res.sesudah);
        }
        return o.lengkap ? res : res.data;
      }, (err) => {
        if (!o.diam) ProgressBar.selesai();
        throw err instanceof ApiError ? err : new ApiError('JARINGAN', (err && err.message) || 'Koneksi gagal.');
      });
    },

    _kirim(req, o, coba) {
      // Mode demo lokal eksplisit (hanya jika dipilih pengguna di layar login)
      if (this.mode === 'demo' && window.EDS_DEMO) {
        return window.EDS_DEMO.handle(req);
      }

      const url = (CFG.GAS_API_URL || '').trim();
      if (!url) {
        return Promise.reject(new ApiError('CONFIG', 'URL server /exec belum diisi pada js/config.js.'));
      }

      const self = this;
      const ctrl = window.AbortController ? new AbortController() : null;
      const batas = setTimeout(() => { if (ctrl) ctrl.abort(); }, o.batasMs || 45000);
      const bolehUlang = !!BACA[req.action] || req.action === 'batch';

      return fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // WAJIB text/plain agar tanpa preflight CORS
        body: JSON.stringify(req),
        redirect: 'follow',
        signal: ctrl ? ctrl.signal : undefined
      })
        .then((r) => {
          clearTimeout(batas);
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.text();
        })
        .then((t) => {
          try {
            return JSON.parse(t);
          } catch (e) {
            throw new Error('Respons server bukan JSON. Pastikan backend-gas/ sudah ditempel & dideploy ulang (akses: Siapa saja).');
          }
        })
        .then((res) => {
          self.putus = false;
          if (!res.ok && res.error && res.error.code === 'SERVER_BUSY' && coba < 2) {
            return jeda(700 * (coba + 1)).then(() => self._kirim(req, o, coba + 1));
          }
          return res;
        }, (err) => {
          clearTimeout(batas);
          if (bolehUlang && coba < 2) {
            return jeda(600 * (coba + 1)).then(() => self._kirim(req, o, coba + 1));
          }
          self.putus = true; // TULIS tidak pernah diulang saat jaringan putus
          const msg = (err && err.name === 'AbortError')
            ? 'Server tidak merespons (batas waktu). Periksa koneksi Anda.'
            : (err && err.message) || 'Tidak dapat terhubung ke server GAS.';
          throw new ApiError('JARINGAN', msg);
        });
    },

    hangatkan(lingkup) {
      if (this.mode === 'demo' || !CFG.GAS_API_URL) return;
      try {
        const k = 'eds_warm_' + lingkup;
        const last = Number(sessionStorage.getItem(k) || 0);
        if (Date.now() - last < 240000) return;
        sessionStorage.setItem(k, String(Date.now()));
        fetch(CFG.GAS_API_URL + '?w=' + encodeURIComponent(lingkup), { mode: 'no-cors' }).catch(() => {});
      } catch (e) { /* noop */ }
    }
  };

  const Data = {
    c: {},
    inflight: {},
    epoch: 0,
    dipakai: {},
    antre: null,
    SEGAR: 30000,

    kunci(a, p) {
      return a + '|' + JSON.stringify(p || {});
    },

    ambil(a, p, o) {
      const opts = o || {};
      const k = this.kunci(a, p);
      const e = this.c[k];
      const segar = opts.ttl == null ? this.SEGAR : opts.ttl;
      this.dipakai[k] = 1;
      if (e && !opts.paksa && !e.tulis) {
        if (e.basi || Date.now() - e.t > segar) {
          this._jaringan(a, p, k, true);
        }
        return Promise.resolve(e.d);
      }
      return this._jaringan(a, p, k, false);
    },

    _jaringan(a, p, k, latar) {
      const self = this;
      const ep = this.epoch;
      if (this.inflight[k]) return this.inflight[k];
      const pr = this._antre(a, p, latar).then((d) => {
        delete self.inflight[k];
        if (ep !== self.epoch && latar) return d;
        const lama = self.c[k];
        const h = hashStr(d);
        self.c[k] = { d: d, t: Date.now(), h: h };
        self.simpanSesi();
        if (latar && lama && lama.h !== h && self.dipakai[k] && API.onRefreshNeeded) {
          API.onRefreshNeeded();
        }
        return d;
      }, (er) => {
        delete self.inflight[k];
        if (latar) return null;
        throw er;
      });
      this.inflight[k] = pr;
      return pr;
    },

    _antre(a, p, diam) {
      const self = this;
      return new Promise((ok, gagal) => {
        if (!self.antre) {
          self.antre = [];
          setTimeout(() => self._kirimAntre(), 0);
        }
        self.antre.push({ a: a, p: p, ok: ok, gagal: gagal, diam: diam });
      });
    },

    _kirimAntre() {
      const q = this.antre;
      this.antre = null;
      while (q && q.length) {
        const paket = q.splice(0, 10);
        if (paket.length === 1) {
          const j = paket[0];
          API.panggil(j.a, j.p, { diam: j.diam }).then(j.ok, j.gagal);
          continue;
        }
        API.panggil(
          'batch',
          { calls: paket.map((j) => ({ action: j.a, payload: j.p })) },
          { diam: paket.every((j) => j.diam) }
        ).then((hasil) => {
          paket.forEach((j, i) => {
            const r = hasil[i] || {};
            if (r.tokenBaru) {
              API.token = r.tokenBaru;
              if (API.onTokenUpdate) API.onTokenUpdate(r.tokenBaru);
            }
            if (r.ok) j.ok(r.data);
            else {
              if (r.error && r.error.code === 'AUTH_REQUIRED' && API.onAuthExpired) {
                API.onAuthExpired(r.error.message);
              }
              j.gagal(new ApiError((r.error || {}).code, (r.error || {}).message));
            }
          });
        }, (er) => {
          paket.forEach((j) => j.gagal(er));
        });
      }
    },

    setelahTulis(minta, hasil) {
      this.epoch++;
      const c = this.c;
      const self = this;
      Object.keys(c).forEach((k) => {
        c[k].basi = true;
        c[k].tulis = true;
      });
      (hasil || []).forEach((r, i) => {
        const q = minta && minta[i];
        if (r && r.ok && q) {
          c[self.kunci(q[0], q[1])] = { d: r.data, t: Date.now(), h: hashStr(r.data) };
        }
      });
      this.simpanSesi();
    },

    simpanLangsung(a, p, data) {
      this.c[this.kunci(a, p)] = { d: data, t: Date.now(), h: hashStr(data) };
      this.simpanSesi();
    },

    tandaiBasiSemua() {
      this.epoch++;
      Object.keys(this.c).forEach((k) => {
        this.c[k].basi = true;
        this.c[k].tulis = true;
      });
    },

    hapusSemua() {
      this.c = {};
      this.inflight = {};
      this.dipakai = {};
      this.epoch++;
      try {
        if (API.uid) sessionStorage.removeItem('eds_swr_' + API.uid);
      } catch (e) { /* noop */ }
    },

    prefetch(daftar, segera) {
      const self = this;
      const run = () => {
        (daftar || []).forEach((x) => {
          const k = self.kunci(x[0], x[1]);
          if (!self.c[k] && !self.inflight[k]) self._jaringan(x[0], x[1] || {}, k, true);
        });
      };
      if (segera) run();
      else if (window.requestIdleCallback) window.requestIdleCallback(run, { timeout: 2200 });
      else setTimeout(run, 800);
    },

    simpanSesi: debounce(function () {
      try {
        if (!API.uid) return;
        const o = {};
        Object.keys(Data.c)
          .sort((a, b) => Data.c[b].t - Data.c[a].t)
          .slice(0, 20)
          .forEach((k) => { o[k] = Data.c[k]; });
        sessionStorage.setItem('eds_swr_' + API.uid, JSON.stringify(o));
      } catch (e) { /* quota ignore */ }
    }, 800),

    pulihkanSesi() {
      try {
        if (!API.uid) return;
        const o = JSON.parse(sessionStorage.getItem('eds_swr_' + API.uid) || '{}');
        Object.keys(o).forEach((k) => {
          o[k].basi = true;
          Data.c[k] = o[k];
        });
      } catch (e) { /* ignore */ }
    }
  };

  window.EDS_API = API;
  window.EDS_DATA = Data;
  window.EDS_ERR = ApiError;
  window.Q = function (a, p, o) { return Data.ambil(a, p, o); };
  window.T = function (a, p, o) { return API.panggil(a, p, o); };
})();
