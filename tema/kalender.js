/* HRB CoRe — Kalender tema hari besar.
   Tanggal libur 2027 mengikuti SKB 3 Menteri (Kemenko PMK, 15 Sep 2026).
   Setiap tahun (setelah SKB terbit, biasanya September) cukup tambah blok tahun baru di GESER. */
(function (G) {
  'use strict';
  var T = G.HRBTema = G.HRBTema || {};

  /* ---------- Katalog tema ---------- */
  function k(nama, tingkat, tersedia, file) { return { nama: nama, tingkat: tingkat, tersedia: !!tersedia, file: file }; }
  var R = 'ringan.js';
  T.KATALOG = {
    natal:           k('Natal', 'besar', 1, 'natal.js'),
    tahunbaru:       k('Tahun Baru', 'besar', 1, 'tahunbaru.js'),
    imlek:           k('Imlek', 'besar', 0, 'imlek.js'),
    ramadan:         k('Ramadan', 'besar', 0, 'ramadan.js'),
    idulfitri:       k('Idulfitri', 'besar', 0, 'idulfitri.js'),
    nyepi:           k('Nyepi', 'besar', 0, 'nyepi.js'),
    paskah:          k('Paskah', 'besar', 0, 'paskah.js'),
    waisak:          k('Waisak', 'besar', 0, 'waisak.js'),
    iduladha:        k('Iduladha', 'besar', 0, 'iduladha.js'),
    kemerdekaan:     k('Kemerdekaan RI', 'besar', 0, 'kemerdekaan.js'),
    tanampohon:      k('Menanam Pohon & Lingkungan', 'besar', 0, 'tanampohon.js'),
    isramikraj:      k('Isra Mikraj', 'ringan', 1, R),
    ibu:             k('Hari Ibu', 'ringan', 1, R),
    buruh:           k('Hari Buruh', 'ringan', 0, R),
    kenaikan:        k('Kenaikan Yesus Kristus', 'ringan', 0, R),
    pancasila:       k('Hari Lahir Pancasila', 'ringan', 0, R),
    tahunbaruislam:  k('Tahun Baru Islam', 'ringan', 0, R),
    maulid:          k('Maulid Nabi', 'ringan', 0, R),
    hutan:           k('Hari Hutan Sedunia', 'ringan', 0, R),
    kartini:         k('Hari Kartini', 'ringan', 0, R),
    bumi:            k('Hari Bumi', 'ringan', 0, R),
    hardiknas:       k('Hari Pendidikan Nasional', 'ringan', 0, R),
    harkitnas:       k('Hari Kebangkitan Nasional', 'ringan', 0, R),
    bhayangkara:     k('Hari Bhayangkara', 'ringan', 0, R),
    anak:            k('Hari Anak Nasional', 'ringan', 0, R),
    haornas:         k('Hari Olahraga Nasional', 'ringan', 0, R),
    radio:           k('Hari Radio', 'ringan', 0, R),
    kesaktian:       k('Hari Kesaktian Pancasila', 'ringan', 0, R),
    batik:           k('Hari Batik Nasional', 'ringan', 0, R),
    santri:          k('Hari Santri', 'ringan', 0, R),
    sumpahpemuda:    k('Hari Sumpah Pemuda', 'ringan', 0, R),
    pahlawan:        k('Hari Pahlawan', 'ringan', 0, R)
  };
  T.KATALOG.guru = k('Hari Guru Nasional', 'ringan', 0, R);

  /* ---------- Tanggal ---------- */
  function iso(d) { return d.toISOString().slice(0, 10); }
  function tgl(s) { return new Date(s + 'T00:00:00Z'); }
  function geser(s, n) { var d = tgl(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  T.paskah = function (y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4,
      f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
      i = Math.floor(c / 4), kk = c % 4, l = (32 + 2 * e + 2 * i - h - kk) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      bulan = Math.floor((h + l - 7 * m + 114) / 31), hari = ((h + l - 7 * m + 114) % 31) + 1;
    return y + '-' + pad(bulan) + '-' + pad(hari);
  };

  /* Hijriah (Umm al-Qura bawaan browser) — perkiraan bila tahun belum ada di tabel GESER. */
  var fmtH = null;
  function hijri(s) {
    try {
      fmtH = fmtH || new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { timeZone: 'UTC', day: 'numeric', month: 'numeric', year: 'numeric' });
      var o = {}; fmtH.formatToParts(tgl(s)).forEach(function (p) { o[p.type] = parseInt(p.value, 10); });
      return o.year ? { y: o.year, m: o.month, d: o.day } : null;
    } catch (e) { return null; }
  }
  T.hijri = hijri;
  T.hijriahSemua = function (y, bulan, hari) {
    var hasil = [], s = y + '-01-01';
    if (!hijri(s)) return hasil;
    while (s.slice(0, 4) === String(y)) { var h = hijri(s); if (h && h.m === bulan && h.d === hari) hasil.push(s); s = geser(s, 1); }
    return hasil;
  };
  T.hijriah = function (y, bulan, hari) { return T.hijriahSemua(y, bulan, hari)[0] || null; };

  /* ---------- Hari besar yang tanggalnya berpindah ---------- */
  var GESER = {
    2026: { isramikraj: ['2026-01-16'], imlek: '2026-02-17', ramadan: '2026-02-18', idulfitri: '2026-03-20', nyepi: '2026-03-19',
            iduladha: '2026-05-27', waisak: '2026-05-31', tahunbaruislam: '2026-06-16', maulid: '2026-08-25' },
    /* SKB 3 Menteri 2027 (1 Ramadan 1448 H = perkiraan; ditetapkan Kemenag) */
    2027: { isramikraj: ['2027-01-05', '2027-12-26'], imlek: '2027-02-06', ramadan: '2027-02-08', idulfitri: '2027-03-10', nyepi: '2027-03-08',
            iduladha: '2027-05-17', waisak: '2027-05-20', tahunbaruislam: '2027-06-06', maulid: '2027-08-15' },
    /* 2028: perkiraan, cocokkan dengan SKB 2028 */
    2028: { imlek: '2028-01-26', nyepi: '2028-03-26', waisak: '2028-05-09', perkiraan: true }
  };

  function ent(id, hari, mulai, selesai, perk) {
    var e = { id: id, nama: T.KATALOG[id].nama, tingkat: T.KATALOG[id].tingkat, hari: hari, mulai: mulai, selesai: selesai, tahun: +hari.slice(0, 4) };
    if (perk) e.perkiraan = true;
    return e;
  }

  var cache = {};
  T.jadwal = function (y) {
    if (cache[y]) return cache[y].slice();
    var g = GESER[y] || {}, P = !!g.perkiraan || !GESER[y], L = [], p;
    function tetap(id, md, mulaiN, selesaiN) { var h = y + '-' + md; L.push(ent(id, h, geser(h, mulaiN || 0), geser(h, selesaiN || 0))); }
    function satu(id, h, a, b, perk) { if (h) L.push(ent(id, h, geser(h, a || 0), geser(h, b || 0), perk)); }
    function hij(id, bln, hr) { return T.hijriahSemua(y, bln, hr); }

    /* tema besar */
    L.push(ent('tahunbaru', y + '-01-01', (y - 1) + '-12-28', y + '-01-15'));
    L.push(ent('natal', y + '-12-25', y + '-12-01', y + '-12-27'));
    satu('imlek', g.imlek, -7, 14, !g.imlek || g.perkiraan);
    p = T.paskah(y); L.push(ent('paskah', p, geser(p, -2), p));
    var idf = g.idulfitri || hij('idulfitri', 10, 1)[0];
    var ram = g.ramadan || hij('ramadan', 9, 1)[0];
    if (ram && idf) L.push(ent('ramadan', ram, ram, geser(idf, -1), !g.ramadan));
    satu('idulfitri', idf, 0, 7, !g.idulfitri);
    satu('nyepi', g.nyepi, -1, 1, !!g.perkiraan);
    satu('waisak', g.waisak, -2, 1, !!g.perkiraan);
    satu('iduladha', g.iduladha || hij('iduladha', 12, 10)[0], -2, 3, !g.iduladha);
    L.push(ent('kemerdekaan', y + '-08-17', y + '-08-01', y + '-08-31'));
    tetap('tanampohon', '11-28');
    var ling = ent('tanampohon', y + '-06-05', y + '-06-05', y + '-06-05'); ling.nama = 'Hari Lingkungan Hidup Sedunia'; L.push(ling);

    /* tema ringan */
    (g.isramikraj || hij('isramikraj', 7, 27)).forEach(function (h) { satu('isramikraj', h, 0, 0, !g.isramikraj); });
    satu('kenaikan', geser(p, 39));
    satu('tahunbaruislam', g.tahunbaruislam || hij('tahunbaruislam', 1, 1)[0], 0, 0, !g.tahunbaruislam);
    satu('maulid', g.maulid || hij('maulid', 3, 12)[0], 0, 0, !g.maulid);
    [['hutan', '03-21'], ['kartini', '04-21'], ['bumi', '04-22'], ['buruh', '05-01'], ['hardiknas', '05-02'], ['harkitnas', '05-20'],
     ['pancasila', '06-01'], ['bhayangkara', '07-01'], ['anak', '07-23'], ['haornas', '09-09'], ['radio', '09-11'],
     ['kesaktian', '10-01'], ['batik', '10-02'], ['santri', '10-22'], ['sumpahpemuda', '10-28'], ['pahlawan', '11-10'],
     ['guru', '11-25'], ['ibu', '12-22']].forEach(function (x) { tetap(x[0], x[1]); });

    L.sort(function (a, b) { return a.hari < b.hari ? -1 : a.hari > b.hari ? 1 : 0; });
    cache[y] = L;
    return L.slice();
  };

  /* Tema besar yang bertumpuk: urutan prioritas khusus, lalu rentang terpendek menang. */
  var PRIO = { nyepi: 3, idulfitri: 2, ramadan: 1 };
  function lama(e) { return (tgl(e.selesai) - tgl(e.mulai)) / 864e5; }

  T.resolve = function (s) {
    var y = +s.slice(0, 4), besar = [], ringan = [];
    [y, y + 1].forEach(function (yy) {
      T.jadwal(yy).forEach(function (e) {
        if (e.mulai <= s && s <= e.selesai) (e.tingkat === 'besar' ? besar : ringan).push(e);
      });
    });
    besar.sort(function (a, b) { return ((PRIO[b.id] || 0) - (PRIO[a.id] || 0)) || (lama(a) - lama(b)); });
    return { besar: besar[0] || null, ringan: ringan };
  };
})(typeof window !== 'undefined' ? window : globalThis);
