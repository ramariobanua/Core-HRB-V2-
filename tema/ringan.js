/* HRB CoRe — tema ringan (banner + ucapan + aksen, 1 hari).
   Tambah hari peringatan baru: panggil HRBTema.daftarRingan(id, {warna:[gelap, aksen], motif:'<svg pattern>', ikon:'<svg>', makna:'…', ucapan:function(e){…}})
   lalu ubah KATALOG[id].tersedia = true di kalender.js. */
(function (T) {
  'use strict';
  T.daftarRingan = function (id, c) {
    var a = c.warna[0], b = c.warna[1], S = 'html[data-hari="' + id + '"]';
    var css = S + '{--tm-badge-bg:rgba(255,255,255,.08);--tm-badge-ink:' + b + ';--tm-badge-line:' + b + '66;--moss:' + b + ';--brass:' + b + '}' +
      S + ' .tm-hero{background:linear-gradient(110deg,' + a + ' 0%,' + a + ' 45%,' + (c.warna[2] || a) + ' 100%)!important;border:1px solid ' + b + '40!important;box-shadow:0 24px 56px -28px ' + a + 'cc!important}' +
      S + ' .tm-hero>*:not(.tm-scene):not(.tm-veil){position:relative;z-index:3}' +
      S + ' .tm-hero .hero-kicker{color:' + b + '!important}' +
      S + ' .tm-hero h2,' + S + ' .tm-hero .hero-value b{color:#fff!important}' +
      S + ' .tm-hero p,' + S + ' .tm-hero h2 span{color:rgba(255,255,255,.86)!important}' +
      S + ' .tm-hero .hero-value{color:rgba(255,255,255,.74)!important;border-left-color:' + b + '55!important}' +
      S + ' .tm-hero .hero-value svg.i{background:' + b + '22!important;color:' + b + '!important}' +
      S + ' .tm-hero .hero-values{max-width:min(640px,58%)!important}' +
      S + ' .topbar{box-shadow:inset 0 -2px 0 ' + b + '}' +
      S + ' .tm-hero .home-search-btn{background:' + (c.warna[2] || a) + '!important;color:#fff!important}' +
      '.tm-ringan{position:absolute;inset:0;z-index:0;pointer-events:none;border-radius:inherit;overflow:hidden}' +
      '.tm-ringan>svg{position:absolute;inset:0;width:100%;height:100%}' +
      '.tm-ringan .tm-ikon{position:absolute;right:4%;top:50%;width:min(34%,320px);transform:translateY(-50%);opacity:.95}' +
      '.tm-ringan .tm-makna{position:absolute;right:4%;bottom:7%;max-width:min(34%,320px);text-align:center;font-size:12.5px;line-height:1.5;color:rgba(255,255,255,.78);font-style:italic}' +
      '.tm-ringan .tm-ikon{animation:tmMengambang 6s ease-in-out infinite}' +
      '@keyframes tmMengambang{0%,100%{transform:translateY(-50%)}50%{transform:translateY(calc(-50% - 6px))}}' +
      '@media (max-width:700px){.tm-ringan .tm-ikon{width:120px;top:auto;bottom:16px;right:16px;transform:none;opacity:.35;animation:none}.tm-ringan .tm-makna{display:none}' +
      S + ' .tm-hero .hero-values{max-width:none!important}}' +
      '@media (prefers-reduced-motion:reduce){.tm-ringan *{animation:none!important}}';
    T.daftar(id, {
      css: css,
      ucapan: c.ucapan,
      banner: function () {
        return '<div class="tm-scene tm-ringan"><svg aria-hidden="true"><defs><pattern id="tmp-' + id + '" width="' + (c.ukuran || 48) + '" height="' + (c.ukuran || 48) +
          '" patternUnits="userSpaceOnUse">' + c.motif + '</pattern><linearGradient id="tmf-' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".55" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff"/></linearGradient>' +
          '<mask id="tmm-' + id + '"><rect width="100%" height="100%" fill="url(#tmf-' + id + ')"/></mask></defs>' +
          '<rect width="100%" height="100%" fill="url(#tmp-' + id + ')" mask="url(#tmm-' + id + ')" opacity=".5"/></svg>' +
          '<div class="tm-ikon">' + c.ikon + '</div><div class="tm-makna">' + c.makna + '</div></div>';
      }
    });
  };

  /* ---- Hari Ibu (22 Desember) ---- */
  T.daftarRingan('ibu', {
    warna: ['#4A1834', '#F4B6C2', '#7A2E52'], ukuran: 56,
    motif: '<g fill="none" stroke="#F4B6C2" stroke-opacity=".35" stroke-width="1"><circle cx="28" cy="28" r="3"/>' +
      '<path d="M28 21c3-6 9-4 7 2M35 28c6 3 4 9-2 7M28 35c-3 6-9 4-7-2M21 28c-6-3-4-9 2-7"/></g>',
    ikon: '<svg viewBox="0 0 200 200"><defs><linearGradient id="tmi-ibu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD6DE"/><stop offset="1" stop-color="#E98AA0"/></linearGradient></defs>' +
      '<g fill="url(#tmi-ibu)"><path d="M100 172C58 142 30 116 30 84c0-20 15-36 34-36 15 0 28 9 36 22 8-13 21-22 36-22 19 0 34 16 34 36 0 32-28 58-70 88z" opacity=".92"/></g>' +
      '<g transform="translate(100 96)" fill="#fff" opacity=".92">' +
      [0, 72, 144, 216, 288].map(function (r) { return '<ellipse rx="8" ry="16" cy="-15" transform="rotate(' + r + ')"/>'; }).join('') +
      '<circle r="7" fill="#F7C9D3"/></g></svg>',
    makna: 'Terima kasih untuk setiap kasih, doa, dan ketulusan seorang ibu.',
    ucapan: function (e) { return '♥ Selamat Hari Ibu ' + e.tahun; }
  });

  /* ---- Isra Mikraj ---- */
  T.daftarRingan('isramikraj', {
    warna: ['#0B2630', '#E3C06B', '#12414C'], ukuran: 60,
    motif: '<g fill="none" stroke="#E3C06B" stroke-opacity=".3" stroke-width="1">' +
      '<path d="M30 8l6.4 15.6L52 30l-15.6 6.4L30 52l-6.4-15.6L8 30l15.6-6.4z"/><rect x="18" y="18" width="24" height="24" transform="rotate(45 30 30)"/></g>',
    ikon: '<svg viewBox="0 0 200 200"><defs><linearGradient id="tmi-isra" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FBE7A6"/><stop offset="1" stop-color="#C99A3C"/></linearGradient></defs>' +
      '<path d="M128 30a62 62 0 1 0 38 104A52 52 0 1 1 128 30z" fill="url(#tmi-isra)"/>' +
      '<g fill="#FBE7A6"><path d="M150 44l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M168 82l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" opacity=".8"/><path d="M60 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" opacity=".7"/></g>' +
      '<g fill="#E3C06B" opacity=".9"><path d="M70 176v-34c0-18 14-30 30-36 16 6 30 18 30 36v34z"/><rect x="96" y="92" width="8" height="14"/><circle cx="100" cy="90" r="4"/>' +
      '<rect x="44" y="132" width="12" height="44"/><path d="M44 132l6-12 6 12z"/><rect x="144" y="132" width="12" height="44"/><path d="M144 132l6-12 6 12z"/></g></svg>',
    makna: 'Mengenang perjalanan Isra Mikraj dan turunnya perintah salat lima waktu.',
    ucapan: function (e) { var h = T.hijri && T.hijri(e.hari); return '☾ Memperingati Isra Mikraj Nabi Muhammad SAW' + (h ? ' ' + h.y + ' H' : ''); }
  });
})(window.HRBTema);
