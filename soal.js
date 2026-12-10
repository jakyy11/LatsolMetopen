// Data Soal Latihan Metodologi Penelitian (Metopen)
// Format mendukung multi-paket dinamis: cukup tambahkan properti/objek paket baru ke dalam `daftarPaket`,
// maka tombol pemilih paket di sidebar akan otomatis muncul.

const SVG_GAMBAR = {
  histogramSoal4: `
    <figure class="soal-figure" role="img" aria-label="Histogram skor pretest konsep Usaha dan Energi dari 40 siswa">
      <svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" class="chart-svg">
        <text x="295" y="24" text-anchor="middle" class="svg-title">Histogram skor pretest konsep Usaha dan Energi (N = 40)</text>
        <!-- Frame -->
        <rect x="70" y="40" width="455" height="224" fill="none" class="svg-axis" stroke-width="1.3"/>
        <!-- Y-axis label -->
        <text x="22" y="152" text-anchor="middle" transform="rotate(-90 22 152)" class="svg-label">Frekuensi (jumlah siswa)</text>
        <!-- X-axis label -->
        <text x="297" y="306" text-anchor="middle" class="svg-label">Skor pretest</text>

        <!-- Y ticks (0 to 14, height 224 -> 16px per unit, y=264 is 0) -->
        <g class="svg-tick-group">
          <line x1="65" y1="264" x2="70" y2="264" class="svg-axis"/><text x="60" y="268" text-anchor="end" class="svg-tick">0</text>
          <line x1="65" y1="232" x2="70" y2="232" class="svg-axis"/><text x="60" y="236" text-anchor="end" class="svg-tick">2</text>
          <line x1="65" y1="200" x2="70" y2="200" class="svg-axis"/><text x="60" y="204" text-anchor="end" class="svg-tick">4</text>
          <line x1="65" y1="168" x2="70" y2="168" class="svg-axis"/><text x="60" y="172" text-anchor="end" class="svg-tick">6</text>
          <line x1="65" y1="136" x2="70" y2="136" class="svg-axis"/><text x="60" y="140" text-anchor="end" class="svg-tick">8</text>
          <line x1="65" y1="104" x2="70" y2="104" class="svg-axis"/><text x="60" y="108" text-anchor="end" class="svg-tick">10</text>
          <line x1="65" y1="72"  x2="70" y2="72"  class="svg-axis"/><text x="60" y="76"  text-anchor="end" class="svg-tick">12</text>
          <line x1="65" y1="40"  x2="70" y2="40"  class="svg-axis"/><text x="60" y="44"  text-anchor="end" class="svg-tick">14</text>
        </g>

        <!-- Bars: 7 bins from x=88 to x=508, each width=60 -->
        <!-- 30-40: 12 (h=192, y=72) -->
        <rect x="88"  y="72"  width="60" height="192" class="svg-bar"/>
        <text x="118" y="65"  text-anchor="middle" class="svg-val">12</text>
        <!-- 40-50: 10 (h=160, y=104) -->
        <rect x="148" y="104" width="60" height="160" class="svg-bar"/>
        <text x="178" y="97"  text-anchor="middle" class="svg-val">10</text>
        <!-- 50-60: 7 (h=112, y=152) -->
        <rect x="208" y="152" width="60" height="112" class="svg-bar"/>
        <text x="238" y="145" text-anchor="middle" class="svg-val">7</text>
        <!-- 60-70: 5 (h=80, y=184) -->
        <rect x="268" y="184" width="60" height="80"  class="svg-bar"/>
        <text x="298" y="177" text-anchor="middle" class="svg-val">5</text>
        <!-- 70-80: 3 (h=48, y=216) -->
        <rect x="328" y="216" width="60" height="48"  class="svg-bar"/>
        <text x="358" y="209" text-anchor="middle" class="svg-val">3</text>
        <!-- 80-90: 2 (h=32, y=232) -->
        <rect x="388" y="232" width="60" height="32"  class="svg-bar"/>
        <text x="418" y="225" text-anchor="middle" class="svg-val">2</text>
        <!-- 90-100: 1 (h=16, y=248) -->
        <rect x="448" y="248" width="60" height="16"  class="svg-bar"/>
        <text x="478" y="241" text-anchor="middle" class="svg-val">1</text>

        <!-- X ticks -->
        <g class="svg-tick-group">
          <line x1="88"  y1="264" x2="88"  y2="270" class="svg-axis"/><text x="88"  y="284" text-anchor="middle" class="svg-tick">30</text>
          <line x1="148" y1="264" x2="148" y2="270" class="svg-axis"/><text x="148" y="284" text-anchor="middle" class="svg-tick">40</text>
          <line x1="208" y1="264" x2="208" y2="270" class="svg-axis"/><text x="208" y="284" text-anchor="middle" class="svg-tick">50</text>
          <line x1="268" y1="264" x2="268" y2="270" class="svg-axis"/><text x="268" y="284" text-anchor="middle" class="svg-tick">60</text>
          <line x1="328" y1="264" x2="328" y2="270" class="svg-axis"/><text x="328" y="284" text-anchor="middle" class="svg-tick">70</text>
          <line x1="388" y1="264" x2="388" y2="270" class="svg-axis"/><text x="388" y="284" text-anchor="middle" class="svg-tick">80</text>
          <line x1="448" y1="264" x2="448" y2="270" class="svg-axis"/><text x="448" y="284" text-anchor="middle" class="svg-tick">90</text>
          <line x1="508" y1="264" x2="508" y2="270" class="svg-axis"/><text x="508" y="284" text-anchor="middle" class="svg-tick">100</text>
        </g>
      </svg>
    </figure>
  `,
  boxplotSoal6: `
    <figure class="soal-figure" role="img" aria-label="Box-plot skor posttest materi Gelombang kelas eksperimen dan kelas kontrol">
      <svg viewBox="0 0 540 340" xmlns="http://www.w3.org/2000/svg" class="chart-svg">
        <text x="295" y="24" text-anchor="middle" class="svg-title">Box-plot skor posttest materi Gelombang</text>
        <!-- Plot area: x=75..515 (w=440), y=42..282 (h=240 for range 40..100 => 4px per unit; y = 282 - (val - 40)*4) -->
        <!-- Horizontal dashed grid lines -->
        <g class="svg-grid">
          <line x1="75" y1="242" x2="515" y2="242"/>
          <line x1="75" y1="202" x2="515" y2="202"/>
          <line x1="75" y1="162" x2="515" y2="162"/>
          <line x1="75" y1="122" x2="515" y2="122"/>
          <line x1="75" y1="82"  x2="515" y2="82"/>
        </g>
        <rect x="75" y="42" width="440" height="240" fill="none" class="svg-axis" stroke-width="1.3"/>
        <text x="22" y="162" text-anchor="middle" transform="rotate(-90 22 162)" class="svg-label">Skor pemecahan masalah</text>

        <!-- Y ticks: 40..100 -->
        <g class="svg-tick-group">
          <line x1="70" y1="282" x2="75" y2="282" class="svg-axis"/><text x="64" y="286" text-anchor="end" class="svg-tick">40</text>
          <line x1="70" y1="242" x2="75" y2="242" class="svg-axis"/><text x="64" y="246" text-anchor="end" class="svg-tick">50</text>
          <line x1="70" y1="202" x2="75" y2="202" class="svg-axis"/><text x="64" y="206" text-anchor="end" class="svg-tick">60</text>
          <line x1="70" y1="162" x2="75" y2="162" class="svg-axis"/><text x="64" y="166" text-anchor="end" class="svg-tick">70</text>
          <line x1="70" y1="122" x2="75" y2="122" class="svg-axis"/><text x="64" y="126" text-anchor="end" class="svg-tick">80</text>
          <line x1="70" y1="82"  x2="75" y2="82"  class="svg-axis"/><text x="64" y="86"  text-anchor="end" class="svg-tick">90</text>
          <line x1="70" y1="42"  x2="75" y2="42"  class="svg-axis"/><text x="64" y="46"  text-anchor="end" class="svg-tick">100</text>
        </g>

        <!-- Kelas Eksperimen (center x=190): min=70 (y=162), Q1=77 (y=134), Med=80 (y=122), Q3=85 (y=102), max=92 (y=74) -->
        <line x1="190" y1="74"  x2="190" y2="102" class="svg-whisker"/>
        <line x1="190" y1="134" x2="190" y2="162" class="svg-whisker"/>
        <line x1="173" y1="74"  x2="207" y2="74"  class="svg-whisker"/>
        <line x1="173" y1="162" x2="207" y2="162" class="svg-whisker"/>
        <rect x="160" y="102" width="60" height="32" class="svg-box"/>
        <line x1="160" y1="122" x2="220" y2="122" class="svg-median"/>
        <line x1="190" y1="282" x2="190" y2="288" class="svg-axis"/>
        <text x="190" y="308" text-anchor="middle" class="svg-label">Kelas Eksperimen</text>

        <!-- Kelas Kontrol (center x=400): min=45 (y=262), Q1=58 (y=210), Med=66 (y=178), Q3=72 (y=154), max=88 (y=90), outlier=95 (y=62) -->
        <line x1="400" y1="90"  x2="400" y2="154" class="svg-whisker"/>
        <line x1="400" y1="210" x2="400" y2="262" class="svg-whisker"/>
        <line x1="383" y1="90"  x2="417" y2="90"  class="svg-whisker"/>
        <line x1="383" y1="262" x2="417" y2="262" class="svg-whisker"/>
        <rect x="370" y="154" width="60" height="56" class="svg-box"/>
        <line x1="370" y1="178" x2="430" y2="178" class="svg-median"/>
        <circle cx="400" cy="62" r="5.5" class="svg-outlier"/>
        <line x1="400" y1="282" x2="400" y2="288" class="svg-axis"/>
        <text x="400" y="308" text-anchor="middle" class="svg-label">Kelas Kontrol</text>
      </svg>
    </figure>
  `
};

const daftarPaket = {
  versi_1: {
    nama: "Versi 1",
    deskripsi: "UAS Metodologi Penelitian · S1 Pendidikan Fisika (50 Soal, α = 0,05)",
    soal: [
      // ==================== CPMK 1 · Sub-CPMK 1.1 (Soal 1–6) ====================
      {
        id: 1,
        topik: "CPMK 1 · Sub-CPMK 1.1 — Statistik Deskriptif (C3)",
        pertanyaan: `<p>Seorang peneliti mengukur hasil belajar materi Hukum Newton pada 10 siswa kelas X. Nilai posttest yang diperoleh adalah: <strong>60, 65, 70, 70, 75, 80, 80, 80, 85, 95</strong>. Nilai mean, median, dan modus data tersebut berturut-turut adalah ....</p>`,
        opsi: [
          "76,0; 75,0; dan 70",
          "77,5; 76,0; dan 80",
          "76,0; 77,5; dan 80",
          "77,5; 80,0; dan 80",
          "76,0; 80,0; dan 70"
        ],
        kunci: 2, // C
        pembahasanBenar: "Mean = (60 + 65 + 70 + 70 + 75 + 80 + 80 + 80 + 85 + 95) / 10 = 760 / 10 = 76,0. Karena n = 10 (genap), median adalah rata-rata data ke-5 dan ke-6 setelah diurutkan: (75 + 80) / 2 = 77,5. Modus adalah nilai yang paling sering muncul, yaitu 80 (muncul tiga kali).",
        alasanSalah: [
          "Menetapkan median hanya pada data ke-5 (75,0) dan modus pada 70 (hanya muncul dua kali, sedangkan 80 muncul tiga kali).",
          "Menukar posisi nilai mean (76,0) dengan nilai median (77,5).",
          "",
          "Menukar nilai mean dengan median (77,5) serta menetapkan median hanya pada data ke-6 (80,0).",
          "Menetapkan median hanya pada data ke-6 (80,0) dan modus pada 70 yang frekuensinya lebih kecil dari 80."
        ]
      },
      {
        id: 2,
        topik: "CPMK 1 · Sub-CPMK 1.1 — Statistik Deskriptif (C3)",
        pertanyaan: `<p>Skor keterampilan berpikir kritis lima siswa pada materi Fluida Statis adalah <strong>6, 7, 8, 9, dan 10</strong>. Standar deviasi sampel (pembagi <em>n</em> &minus; 1) dari data tersebut adalah ....</p>`,
        opsi: [
          "1,41",
          "1,58",
          "2,00",
          "2,50",
          "3,16"
        ],
        kunci: 1, // B
        pembahasanBenar: "Mean = (6 + 7 + 8 + 9 + 10) / 5 = 40 / 5 = 8. Kuadrat selisih terhadap mean: (6−8)²=4, (7−8)²=1, (8−8)²=0, (9−8)²=1, (10−8)²=4 → jumlah = 10. Varians sampel s² = 10 / (5 − 1) = 2,5, sehingga standar deviasi sampel s = √2,5 ≈ 1,58 (JASP, SPSS, dan Jamovi memakai pembagi n − 1).",
        alasanSalah: [
          "1,41 (√2) adalah standar deviasi populasi yang menggunakan pembagi n = 5, bukan n − 1.",
          "",
          "2,00 adalah varians populasi (10 / 5), belum diakarkan dan memakai pembagi n.",
          "2,50 adalah varians sampel s² = 10 / 4, belum diakarkan menjadi standar deviasi.",
          "3,16 (√10) diperoleh jika lupa membagi jumlah kuadrat selisih dengan (n − 1)."
        ]
      },
      {
        id: 3,
        topik: "CPMK 1 · Sub-CPMK 1.1 — Statistik Deskriptif (C4)",
        pertanyaan: `<p>Dua kelas XI mengikuti tes pemahaman konsep Listrik Dinamis. Kelas XI-A memiliki mean 75 dengan standar deviasi (SD) 4, sedangkan kelas XI-B memiliki mean 75 dengan SD 14. Interpretasi yang paling tepat adalah ....</p>`,
        opsi: [
          "Kemampuan siswa kelas XI-B lebih tinggi daripada kelas XI-A karena SD-nya lebih besar.",
          "Kemampuan siswa kelas XI-A lebih rendah daripada kelas XI-B karena SD-nya lebih kecil.",
          "Sebaran skor kedua kelas sama karena rata-rata skor keduanya sama.",
          "Skor siswa kelas XI-A lebih homogen (mengumpul di sekitar mean), sedangkan skor siswa kelas XI-B lebih bervariasi.",
          "Skor siswa kelas XI-B lebih homogen karena rentang skornya lebih lebar."
        ],
        kunci: 3, // D
        pembahasanBenar: "Standar deviasi mengukur sebaran (variabilitas) data terhadap mean, bukan tinggi-rendahnya kemampuan. Mean kedua kelas sama (75), sehingga tingkat kemampuan rata-ratanya setara. SD kecil (4) berarti skor siswa XI-A berkumpul dekat 75 (homogen), sedangkan SD besar (14) berarti skor XI-B tersebar jauh dari 75 (heterogen/bervariasi).",
        alasanSalah: [
          "SD yang besar menunjukkan keragaman skor yang tinggi, bukan tingkat kemampuan rata-rata yang lebih tinggi.",
          "SD yang kecil menunjukkan data seragam/homogen, bukan kemampuan yang lebih rendah.",
          "Kesamaan rata-rata (mean) tidak berarti sebaran data sama; SD 4 dan SD 14 menunjukkan sebaran yang jauh berbeda.",
          "",
          "Rentang skor yang lebih lebar justru menandakan data semakin heterogen, bukan homogen."
        ]
      },
      {
        id: 4,
        topik: "CPMK 1 · Sub-CPMK 1.1 — Statistik Deskriptif (C4)",
        pertanyaan: `<p>Perhatikan histogram skor pretest konsep Usaha dan Energi dari 40 siswa berikut.</p>${SVG_GAMBAR.histogramSoal4}<p>Bentuk distribusi dan hubungan ukuran pemusatan data yang paling sesuai dengan histogram tersebut adalah ....</p>`,
        opsi: [
          "Menjulur ke kanan (skewness positif); mean > median > modus.",
          "Menjulur ke kiri (skewness negatif); mean < median < modus.",
          "Simetris; mean = median = modus.",
          "Menjulur ke kanan (skewness positif); mean < median < modus.",
          "Menjulur ke kiri (skewness negatif); mean > median > modus."
        ],
        kunci: 0, // A
        pembahasanBenar: "Ekor histogram memanjang ke sisi kanan (skor tinggi) sehingga distribusi menjulur ke kanan (skewness positif). Dari frekuensi kelas: modus berada di kelas 30–40 (frekuensi tertinggi = 12), median di kelas 40–50 (≈ 48), dan mean tertarik ekor kanan hingga ≈ 51,75. Jadi berlaku mean > median > modus.",
        alasanSalah: [
          "",
          "Distribusi menjulur ke kiri memiliki ekor panjang di sisi skor rendah, berlawanan dengan histogram pada gambar.",
          "Distribusi simetris memiliki puncak di tengah dengan ekor kiri dan kanan seimbang.",
          "Pada distribusi menjulur ke kanan (positif), nilai ekstrem kanan menarik mean menjadi paling besar (mean > median > modus), bukan paling kecil.",
          "Arah juluran salah (seharusnya ke kanan/positif) dan pada distribusi menjulur ke kiri seharusnya mean < median < modus."
        ]
      },
      {
        id: 5,
        topik: "CPMK 1 · Sub-CPMK 1.1 — Statistik Deskriptif (C3)",
        pertanyaan: `<p>Ringkasan lima angka dari skor tes kemampuan pemecahan masalah materi Kalor adalah: nilai minimum = 40, Q1 = 55, median = 65, Q3 = 80, dan nilai maksimum = 95. Pernyataan yang benar mengenai data tersebut adalah ....</p>`,
        opsi: [
          "IQR = 55 dan terdapat satu pencilan di atas Q3.",
          "IQR = 15 dan nilai 40 merupakan pencilan.",
          "IQR = 25 dan nilai 95 merupakan pencilan.",
          "IQR = 40 dan nilai 40 merupakan pencilan.",
          "IQR = 25 dan tidak terdapat pencilan, karena seluruh data berada di antara batas pagar 17,5 dan 117,5."
        ],
        kunci: 4, // E
        pembahasanBenar: "Jangkauan interkuartil (IQR) = Q3 − Q1 = 80 − 55 = 25. Batas pagar bawah = Q1 − 1,5 × IQR = 55 − 37,5 = 17,5 dan batas pagar atas = Q3 + 1,5 × IQR = 80 + 37,5 = 117,5. Karena nilai minimum (40) ≥ 17,5 dan maksimum (95) ≤ 117,5, tidak terdapat pencilan.",
        alasanSalah: [
          "Angka 55 adalah jangkauan penuh (range = 95 − 40), bukan IQR, dan tidak ada nilai di atas pagar atas 117,5.",
          "15 adalah Q3 − median (80 − 65), bukan Q3 − Q1; selain itu 40 masih jauh di atas pagar bawah 17,5.",
          "Walaupun IQR = 25 benar, nilai maksimum 95 masih di bawah batas pagar atas 117,5 sehingga bukan pencilan.",
          "IQR bukan 40 (itu nilai minimum), dan 40 bukan pencilan karena masih berada di atas batas pagar bawah 17,5.",
          ""
        ]
      },
      {
        id: 6,
        topik: "CPMK 1 · Sub-CPMK 1.1 — Statistik Deskriptif (C4)",
        pertanyaan: `<p>Box-plot berikut menunjukkan skor posttest kemampuan pemecahan masalah materi Gelombang pada kelas eksperimen (menggunakan simulasi PhET) dan kelas kontrol (pembelajaran konvensional).</p>${SVG_GAMBAR.boxplotSoal6}<p>Kesimpulan deskriptif yang paling tepat berdasarkan box-plot tersebut adalah ....</p>`,
        opsi: [
          "Median kelas kontrol lebih tinggi daripada kelas eksperimen, dan sebaran data kelas eksperimen lebih lebar.",
          "Median kelas eksperimen lebih tinggi, kotak (IQR) kelas eksperimen lebih sempit, dan kelas kontrol memiliki satu pencilan di atas.",
          "Median kedua kelas hampir sama, tetapi kelas kontrol memiliki dua pencilan.",
          "Kelas eksperimen memiliki pencilan di bawah, sedangkan kelas kontrol tidak memiliki pencilan.",
          "Median kelas eksperimen lebih tinggi, tetapi kotak (IQR) kelas eksperimen lebih lebar daripada kelas kontrol."
        ],
        kunci: 1, // B
        pembahasanBenar: "Garis tebal dalam kotak menunjukkan median kelas eksperimen (≈ 80) lebih tinggi daripada kelas kontrol (≈ 66). Tinggi kotak (IQR) kelas eksperimen (≈ 77–85, IQR ≈ 8) lebih sempit/pendek dibandingkan kelas kontrol (≈ 58–72, IQR ≈ 14) sehingga lebih homogen. Selain itu terdapat satu titik lingkaran di atas whisker kelas kontrol (≈ 95) yang menandakan satu pencilan atas.",
        alasanSalah: [
          "Terbalik: median kelas kontrol (≈ 66) lebih rendah daripada eksperimen (≈ 80), dan sebaran kelas eksperimen justru lebih sempit.",
          "",
          "Median kedua kelas berbeda cukup jauh (80 vs 66) dan titik pencilan pada kelas kontrol hanya ada satu, bukan dua.",
          "Kelas eksperimen sama sekali tidak memiliki titik pencilan, sedangkan kelas kontrol memiliki satu pencilan di bagian atas.",
          "Meskipun median kelas eksperimen benar lebih tinggi, tinggi kotak (IQR) kelas eksperimen lebih sempit (≈ 8), bukan lebih lebar daripada kelas kontrol (≈ 14)."
        ]
      },

      // ==================== CPMK 1 · Sub-CPMK 1.2 (Soal 7–12) ====================
      {
        id: 7,
        topik: "CPMK 1 · Sub-CPMK 1.2 — Uji Normalitas (C2)",
        pertanyaan: `<p>Seorang peneliti ingin menguji normalitas skor posttest kemampuan representasi fisika pada kelas eksperimen yang terdiri atas <strong>28 siswa</strong> menggunakan JASP/SPSS. Uji normalitas yang paling tepat digunakan adalah ....</p>`,
        opsi: [
          "Uji Levene, karena data berasal dari satu kelompok.",
          "Kolmogorov-Smirnov, karena cocok untuk semua ukuran sampel.",
          "Uji Deviation from Linearity, karena data berskala interval.",
          "Shapiro-Wilk, karena ukuran sampel kecil (n < 50).",
          "Kolmogorov-Smirnov, karena jumlah sampel lebih dari 50."
        ],
        kunci: 3, // D
        pembahasanBenar: "Dalam praktik analisis menggunakan JASP/SPSS, uji Shapiro-Wilk direkomendasikan untuk ukuran sampel kecil (n < 50) karena memiliki kekuatan uji (statistical power) yang lebih baik dalam mendeteksi ketidaknormalan. Karena n = 28 (< 50), uji yang paling tepat adalah Shapiro-Wilk.",
        alasanSalah: [
          "Uji Levene digunakan untuk menguji homogenitas varians antarkelompok, bukan uji normalitas.",
          "Kolmogorov-Smirnov memiliki daya uji yang lebih rendah pada sampel kecil dan lazim dipakai untuk sampel besar (n ≥ 50).",
          "Deviation from Linearity adalah uji asumsi linearitas hubungan dua variabel, bukan uji normalitas.",
          "",
          "Jumlah sampel pada kasus ini adalah 28 siswa (kurang dari 50), bukan lebih dari 50."
        ]
      },
      {
        id: 8,
        topik: "CPMK 1 · Sub-CPMK 1.2 — Uji Normalitas (C3)",
        pertanyaan: `
          <p>Hasil uji normalitas Shapiro-Wilk terhadap skor pretest 30 siswa pada taraf signifikansi &alpha; = 0,05 ditampilkan pada tabel berikut.</p>
          <div class="table-wrap">
            <div class="table-caption">Tests of Normality (Shapiro-Wilk)</div>
            <table class="stat-table">
              <thead>
                <tr><th>Variabel</th><th>Statistic (W)</th><th>df</th><th>Sig.</th></tr>
              </thead>
              <tbody>
                <tr><td>Skor pretest</td><td>0,976</td><td>30</td><td>0,720</td></tr>
              </tbody>
            </table>
          </div>
          <p>Kesimpulan yang tepat adalah ....</p>
        `,
        opsi: [
          "H₀ diterima karena Sig. 0,720 > 0,05; data berdistribusi normal.",
          "H₀ ditolak karena Sig. 0,720 > 0,05; data tidak berdistribusi normal.",
          "H₀ diterima karena W = 0,976 < 1; data tidak berdistribusi normal.",
          "H₀ ditolak karena df = 30 kurang dari 50; data tidak berdistribusi normal.",
          "Tidak dapat disimpulkan karena nilai W tidak sama dengan 1."
        ],
        kunci: 0, // A
        pembahasanBenar: "Pada uji normalitas Shapiro-Wilk, H₀ menyatakan data berdistribusi normal dengan kriteria terima H₀ apabila Sig. > α (0,05). Karena Sig. = 0,720 > 0,05, maka H₀ diterima (gagal ditolak), artinya skor pretest berdistribusi normal.",
        alasanSalah: [
          "",
          "Nilai Sig. > 0,05 selalu menghasilkan keputusan menerima/gagal menolak H₀ (data normal), bukan menolak H₀.",
          "Statistik W memang bernilai antara 0 hingga 1 (semakin dekat ke 1 semakin normal), dan jika H₀ diterima artinya data normal.",
          "Nilai df = 30 (< 50) hanya menunjukkan kesesuaian penggunaan uji Shapiro-Wilk, bukan dasar menolak H₀.",
          "Keputusan uji diambil dari perbandingan nilai Sig. (0,720) terhadap α (0,05); nilai W pada sampel nyata hampir tidak pernah persis 1."
        ]
      },
      {
        id: 9,
        topik: "CPMK 1 · Sub-CPMK 1.2 — Uji Normalitas (C4)",
        pertanyaan: `
          <p>Seorang peneliti membandingkan hasil belajar Termodinamika antara kelas eksperimen (<em>n</em> = 25) dan kelas kontrol (<em>n</em> = 25). Hasil uji normalitas Shapiro-Wilk pada &alpha; = 0,05 adalah sebagai berikut.</p>
          <div class="table-wrap">
            <div class="table-caption">Tests of Normality (Shapiro-Wilk)</div>
            <table class="stat-table">
              <thead>
                <tr><th>Kelompok</th><th>Statistic (W)</th><th>df</th><th>Sig.</th></tr>
              </thead>
              <tbody>
                <tr><td>Kelas eksperimen</td><td>0,965</td><td>25</td><td>0,519</td></tr>
                <tr><td>Kelas kontrol</td><td>0,898</td><td>25</td><td>0,017</td></tr>
              </tbody>
            </table>
          </div>
          <p>Langkah analisis yang paling tepat untuk menguji perbedaan kedua kelas adalah ....</p>
        `,
        opsi: [
          "Independent Samples t-Test, karena jumlah sampel kedua kelas sama.",
          "Paired Samples t-Test, karena kedua kelas diberi tes yang sama.",
          "Uji Mann-Whitney U (non-parametrik), karena data kelas kontrol tidak berdistribusi normal.",
          "Independent Samples t-Test, karena data kelas eksperimen berdistribusi normal.",
          "Korelasi Pearson, karena data kedua kelas berskala interval."
        ],
        kunci: 2, // C
        pembahasanBenar: "Data kelas eksperimen normal (Sig. 0,519 > 0,05), tetapi data kelas kontrol tidak berdistribusi normal (Sig. 0,017 < 0,05). Karena Independent Samples t-Test mensyaratkan kedua kelompok berdistribusi normal dan syarat ini tidak terpenuhi, langkah yang tepat adalah menggunakan uji alternatif non-parametrik untuk dua sampel independen, yaitu uji Mann-Whitney U.",
        alasanSalah: [
          "Kesamaan ukuran sampel (n = 25) tidak menggugurkan pelanggaran asumsi normalitas pada sampel kecil.",
          "Paired Samples t-Test hanya untuk sampel berpasangan (subjek yang sama), bukan dua kelas berbeda, dan juga merupakan uji parametrik.",
          "",
          "Independent Samples t-Test mensyaratkan kedua kelompok berdistribusi normal, tidak cukup hanya satu kelompok saja.",
          "Korelasi Pearson digunakan untuk menguji hubungan dua variabel, bukan menguji perbedaan rata-rata dua kelompok."
        ]
      },
      {
        id: 10,
        topik: "CPMK 1 · Sub-CPMK 1.2 — Uji Normalitas (C2)",
        pertanyaan: `<p>Pada uji normalitas Shapiro-Wilk dengan taraf signifikansi &alpha; = 0,05, pernyataan yang benar mengenai hipotesis dan kriteria keputusan adalah ....</p>`,
        opsi: [
          "H₀: data tidak berdistribusi normal; H₀ diterima jika Sig. > 0,05.",
          "H₀: data berdistribusi normal; H₀ ditolak jika Sig. > 0,05.",
          "H₁: data berdistribusi normal; H₀ ditolak jika Sig. < 0,05.",
          "H₀: data berdistribusi normal; H₀ diterima jika Sig. < 0,05.",
          "H₀: data berdistribusi normal; H₀ diterima jika Sig. > 0,05."
        ],
        kunci: 4, // E
        pembahasanBenar: "Dalam pengujian normalitas, hipotesis nol (H₀) menyatakan tidak ada penyimpangan dari distribusi normal (data berdistribusi normal), sedangkan H₁ menyatakan data tidak berdistribusi normal. H₀ diterima apabila nilai Sig. (p-value) > α (0,05).",
        alasanSalah: [
          "Rumusan H₀ keliru; H₀ harus menyatakan kondisi tidak ada perbedaan terhadap distribusi normal (data normal).",
          "Kriteria keputusan terbalik; jika Sig. > 0,05 maka H₀ diterima, bukan ditolak.",
          "Rumusan H₁ keliru; pernyataan data berdistribusi normal berada pada H₀, bukan H₁.",
          "Kriteria keputusan terbalik; jika Sig. < 0,05 maka H₀ ditolak (data tidak normal)."
        ]
      },
      {
        id: 11,
        topik: "CPMK 1 · Sub-CPMK 1.2 — Uji Normalitas (C3)",
        pertanyaan: `
          <p>Penelitian melibatkan 60 siswa. Uji normalitas Kolmogorov-Smirnov (koreksi Lilliefors) terhadap skor literasi sains pada &alpha; = 0,05 menghasilkan output berikut.</p>
          <div class="table-wrap">
            <div class="table-caption">Tests of Normality (Kolmogorov-Smirnov)</div>
            <table class="stat-table">
              <thead>
                <tr><th>Variabel</th><th>Statistic (K-S)</th><th>df</th><th>Sig.</th></tr>
              </thead>
              <tbody>
                <tr><td>Skor literasi sains</td><td>0,078</td><td>60</td><td>0,200*</td></tr>
              </tbody>
            </table>
            <div class="table-note">* Batas bawah signifikansi sebenarnya (p &ge; 0,200).</div>
          </div>
          <p>Kesimpulan yang tepat adalah ....</p>
        `,
        opsi: [
          "Data tidak berdistribusi normal, karena Sig. 0,200 > 0,05.",
          "Data berdistribusi normal, karena Sig. 0,200 > 0,05.",
          "Data tidak berdistribusi normal, karena statistik K-S (0,078) mendekati nol.",
          "Data berdistribusi normal hanya jika Sig. mendekati nol.",
          "Hasil uji tidak valid karena tanda bintang pada Sig. berarti data tidak normal."
        ],
        kunci: 1, // B
        pembahasanBenar: "Dengan n = 60 (≥ 50), uji Kolmogorov-Smirnov (koreksi Lilliefors) tepat digunakan. Nilai Sig. = 0,200 > 0,05 menunjukkan H₀ diterima sehingga data berdistribusi normal. Tanda bintang (*) pada output SPSS hanya menyatakan 0,200 adalah batas bawah signifikansi sejati (p ≥ 0,200), yang tetap lebih besar daripada 0,05.",
        alasanSalah: [
          "Sig. > 0,05 pada uji normalitas berarti H₀ diterima (data normal), bukan tidak normal.",
          "",
          "Statistik K-S mengukur selisih maksimum fungsi distribusi; semakin kecil (mendekati nol) justru berarti semakin dekat dengan distribusi normal.",
          "Jika Sig. mendekati nol (Sig. < 0,05), H₀ justru ditolak yang berarti data tidak berdistribusi normal.",
          "Tanda bintang (*) pada tabel Lilliefors K-S adalah catatan standar SPSS untuk lower bound of true significance, bukan penanda ketidakvalidan uji."
        ]
      },
      {
        id: 12,
        topik: "CPMK 1 · Sub-CPMK 1.2 — Uji Normalitas (C4)",
        pertanyaan: `<p>Seorang peneliti memakai desain <em>one-group pretest-posttest</em> pada 32 siswa untuk menguji efektivitas simulasi PhET pada materi Rangkaian Listrik. Data akan dianalisis dengan <em>Paired Samples t-Test</em>. Asumsi normalitas pada analisis ini harus diuji terhadap ....</p>`,
        opsi: [
          "selisih (difference) skor posttest dan pretest setiap siswa.",
          "skor pretest saja.",
          "skor posttest saja.",
          "gabungan seluruh skor pretest dan posttest (64 data).",
          "jumlah skor pretest dan posttest setiap siswa."
        ],
        kunci: 0, // A
        pembahasanBenar: "Secara matematis, Paired Samples t-Test setara dengan One-Sample t-Test yang dikenakan pada variabel selisih pasangan skor (Dᵢ = Posttestᵢ − Pretestᵢ). Oleh sebab itu, asumsi normalitas yang wajib dipenuhi adalah normalitas distribusi selisih skor (difference scores) setiap siswa.",
        alasanSalah: [
          "",
          "Menguji skor pretest saja tidak mencerminkan distribusi selisih pasangan skor yang diuji pada statistik t berpasangan.",
          "Menguji skor posttest saja tidak menjamin distribusi selisih (posttest − pretest) berdistribusi normal.",
          "Menggabungkan 64 data melanggar independensi pengamatan dan mencampur dua kondisi waktu yang memiliki rata-rata berbeda.",
          "Paired Samples t-Test menguji rata-rata selisih (pengurangan), bukan penjumlahan skor pretest dan posttest."
        ]
      },

      // ==================== CPMK 1 · Sub-CPMK 1.3 (Soal 13–17) ====================
      {
        id: 13,
        topik: "CPMK 1 · Sub-CPMK 1.3 — Uji Homogenitas & Linearitas (C3)",
        pertanyaan: `
          <p>Uji homogenitas Levene terhadap skor posttest kelas eksperimen dan kelas kontrol (masing-masing <em>n</em> = 30) menghasilkan output berikut.</p>
          <div class="table-wrap">
            <div class="table-caption">Test of Homogeneity of Variances</div>
            <table class="stat-table">
              <thead>
                <tr><th>Variabel</th><th>Levene Statistic (F)</th><th>df1</th><th>df2</th><th>Sig.</th></tr>
              </thead>
              <tbody>
                <tr><td>Skor posttest</td><td>0,874</td><td>1</td><td>58</td><td>0,354</td></tr>
              </tbody>
            </table>
          </div>
          <p>Kesimpulan yang benar pada &alpha; = 0,05 adalah ....</p>
        `,
        opsi: [
          "Varians kedua kelompok tidak homogen karena Sig. 0,354 > 0,05.",
          "Varians kedua kelompok tidak homogen karena rata-rata kedua kelompok berbeda.",
          "Varians kedua kelompok homogen karena Sig. 0,354 < 0,05.",
          "Asumsi homogenitas ditolak sehingga data harus dianalisis dengan uji non-parametrik.",
          "Varians kedua kelompok homogen (H₀ diterima) karena Sig. 0,354 > 0,05."
        ],
        kunci: 4, // E
        pembahasanBenar: "Hipotesis uji Levene adalah H₀: varians kedua kelompok sama (homogen) dan H₁: varians berbeda. Karena Sig. = 0,354 > 0,05, maka H₀ diterima sehingga varians kedua kelompok dinyatakan homogen.",
        alasanSalah: [
          "Kriteria terbalik; nilai Sig. > 0,05 pada uji Levene menunjukkan varians homogen, bukan tidak homogen.",
          "Uji Levene menguji kesamaan varians (sebaran data), bukan kesamaan rata-rata.",
          "Secara matematis 0,354 lebih besar daripada 0,05, bukan lebih kecil.",
          "Asumsi homogenitas terpenuhi (tidak ditolak); kalaupun tidak homogen pada uji t independen, tetap dapat memakai koreksi Welch tanpa harus ke non-parametrik.",
          ""
        ]
      },
      {
        id: 14,
        topik: "CPMK 1 · Sub-CPMK 1.3 — Uji Homogenitas & Linearitas (C3)",
        pertanyaan: `<p>Pada analisis <em>Independent Samples t-Test</em> untuk membandingkan hasil belajar Optik dua kelas, uji Levene menghasilkan <strong>Sig. = 0,008</strong> (&alpha; = 0,05). Tindakan yang tepat adalah ....</p>`,
        opsi: [
          "menggunakan baris “Equal variances assumed” karena Sig. Levene < 0,05.",
          "mengabaikan uji Levene karena t-Test tidak memerlukan asumsi apa pun.",
          "mengganti analisis dengan Paired Samples t-Test.",
          "menggunakan baris “Equal variances not assumed” (koreksi Welch) karena varians tidak homogen.",
          "menggunakan baris “Equal variances assumed” karena varians kedua kelas homogen."
        ],
        kunci: 3, // D
        pembahasanBenar: "Karena Sig. Levene = 0,008 < 0,05, maka H₀ (varians sama) ditolak, artinya varians kedua kelas tidak homogen. Pada output Independent Samples t-Test di SPSS/JASP, baris yang wajib dibaca adalah “Equal variances not assumed” (uji t Welch) yang menyesuaikan nilai derajat kebebasan (df).",
        alasanSalah: [
          "Baris “Equal variances assumed” hanya digunakan apabila Sig. Levene > 0,05 (varians homogen).",
          "Independent Samples t-Test standar memerlukan evaluasi kesamaan varians untuk menentukan rumus galat baku dan df yang tepat.",
          "Paired Samples t-Test tidak boleh digunakan untuk dua kelas berbeda yang subjeknya saling independen.",
          "",
          "Sig. 0,008 < 0,05 menunjukkan varians tidak homogen, bukan homogen."
        ]
      },
      {
        id: 15,
        topik: "CPMK 1 · Sub-CPMK 1.3 — Uji Homogenitas & Linearitas (C4)",
        pertanyaan: `
          <p>Hasil belajar Kalor tiga kelompok (model PBL, PjBL, dan konvensional; masing-masing <em>n</em> = 20) akan dianalisis dengan <em>One-Way ANOVA</em>. Uji homogenitas Levene menghasilkan output berikut.</p>
          <div class="table-wrap">
            <div class="table-caption">Test of Homogeneity of Variances</div>
            <table class="stat-table">
              <thead>
                <tr><th>Variabel</th><th>Levene Statistic (F)</th><th>df1</th><th>df2</th><th>Sig.</th></tr>
              </thead>
              <tbody>
                <tr><td>Hasil belajar</td><td>2,150</td><td>2</td><td>57</td><td>0,126</td></tr>
              </tbody>
            </table>
          </div>
          <p>Pernyataan yang benar pada &alpha; = 0,05 adalah ....</p>
        `,
        opsi: [
          "Varians tidak homogen sehingga ANOVA tidak boleh digunakan dalam kondisi apa pun.",
          "Varians homogen (Sig. > 0,05), asumsi ANOVA terpenuhi, dan uji lanjut Tukey dapat dipakai bila ANOVA signifikan.",
          "Varians tidak homogen sehingga uji lanjut yang dipakai adalah Games-Howell.",
          "Varians homogen sehingga uji lanjut yang dipakai adalah Games-Howell.",
          "Varians homogen sehingga ANOVA tidak memerlukan uji lanjut."
        ],
        kunci: 1, // B
        pembahasanBenar: "Nilai Sig. Levene = 0,126 > 0,05 menunjukkan varians ketiga kelompok homogen sehingga asumsi homogenitas One-Way ANOVA terpenuhi. Apabila hasil uji F ANOVA signifikan, uji lanjut (post hoc) yang sesuai untuk varians homogen dan ukuran sampel sama adalah Tukey HSD.",
        alasanSalah: [
          "Sig. 0,126 > 0,05 berarti varians homogen; selain itu jika tidak homogen pun masih tersedia Welch ANOVA.",
          "",
          "Varians pada output tersebut homogen (Sig. 0,126 > 0,05), sedangkan Games-Howell dikhususkan saat varians tidak homogen.",
          "Games-Howell dirancang untuk kondisi varians tidak homogen (equal variances not assumed), bukan saat homogen.",
          "Homogenitas varians tidak menghilangkan kebutuhan uji lanjut; bila ANOVA signifikan, uji lanjut tetap diperlukan untuk mengetahui pasangan mana yang berbeda."
        ]
      },
      {
        id: 16,
        topik: "CPMK 1 · Sub-CPMK 1.3 — Uji Homogenitas & Linearitas (C4)",
        pertanyaan: `
          <p>Uji linearitas antara motivasi belajar (X) dan hasil belajar fisika (Y) pada 40 siswa menghasilkan tabel ANOVA berikut (&alpha; = 0,05).</p>
          <div class="table-wrap">
            <div class="table-caption">ANOVA Table (Test for Linearity)</div>
            <table class="stat-table">
              <thead>
                <tr><th>Sumber variasi</th><th>Sum of Squares</th><th>df</th><th>Mean Square</th><th>F</th><th>Sig.</th></tr>
              </thead>
              <tbody>
                <tr><td>Between Groups (Combined)</td><td>2076,00</td><td>9</td><td>230,67</td><td>7,689</td><td>&lt; 0,001</td></tr>
                <tr><td class="indent-cell">Linearity</td><td>1800,00</td><td>1</td><td>1800,00</td><td>60,000</td><td>&lt; 0,001</td></tr>
                <tr><td class="indent-cell">Deviation from Linearity</td><td>276,00</td><td>8</td><td>34,50</td><td>1,150</td><td>0,360</td></tr>
                <tr><td>Within Groups</td><td>900,00</td><td>30</td><td>30,00</td><td></td><td></td></tr>
                <tr><td>Total</td><td>2976,00</td><td>39</td><td></td><td></td><td></td></tr>
              </tbody>
            </table>
          </div>
          <p>Kesimpulan yang tepat mengenai asumsi linearitas adalah ....</p>
        `,
        opsi: [
          "Hubungan X dan Y linear, karena Sig. pada baris Deviation from Linearity (0,360) > 0,05.",
          "Hubungan X dan Y tidak linear, karena Sig. pada baris Linearity (< 0,001) < 0,05.",
          "Hubungan X dan Y tidak linear, karena Sig. pada baris Deviation from Linearity (0,360) > 0,05.",
          "Hubungan X dan Y linear, karena Sig. pada baris Between Groups (Combined) < 0,05.",
          "Linearitas tidak dapat ditentukan karena baris Within Groups tidak memiliki nilai Sig."
        ],
        kunci: 0, // A
        pembahasanBenar: "Asumsi linearitas pada tabel Test for Linearity dievaluasi dari baris Deviation from Linearity (penyimpangan dari garis lurus). Karena Sig. = 0,360 > 0,05, penyimpangan dari model linear tidak signifikan (dan diperkuat baris Linearity dengan Sig. < 0,001 < 0,05), sehingga hubungan X dan Y dinyatakan linear.",
        alasanSalah: [
          "",
          "Sig. < 0,001 pada baris Linearity justru menunjukkan komponen hubungan garis lurus yang sangat signifikan, bukan tidak linear.",
          "Sig. Deviation from Linearity > 0,05 berarti tidak ada penyimpangan berarti dari garis lurus, sehingga hubungannya linear.",
          "Baris Between Groups (Combined) hanya menguji perbedaan rata-rata Y antar nilai X secara keseluruhan tanpa memisahkan pola lurus atau lengkung.",
          "Baris Within Groups merupakan galat (error) sebagai penyebut hitung F, sehingga secara struktur tabel ANOVA memang tidak memiliki kolom F dan Sig."
        ]
      },
      {
        id: 17,
        topik: "CPMK 1 · Sub-CPMK 1.3 — Uji Homogenitas & Linearitas (C5)",
        pertanyaan: `<p>Seorang peneliti memplot hubungan antara durasi belajar mandiri (jam per hari) dan skor tes Fisika pada 50 siswa. Scatterplot menunjukkan pola melengkung berbentuk huruf U terbalik: skor meningkat sampai durasi sekitar 4 jam, kemudian menurun pada durasi yang lebih lama. Evaluasi asumsi dan tindak lanjut yang paling tepat adalah ....</p>`,
        opsi: [
          "Asumsi linearitas terpenuhi, sehingga regresi linear sederhana dapat dilanjutkan.",
          "Asumsi homogenitas tidak terpenuhi, sehingga gunakan koreksi Welch.",
          "Asumsi linearitas tidak terpenuhi, sehingga Pearson/regresi linear sederhana kurang tepat; pertimbangkan transformasi data atau model non-linear.",
          "Asumsi normalitas tidak terpenuhi, sehingga data harus dibuang.",
          "Asumsi linearitas terpenuhi karena nilai r pasti signifikan pada sampel 50 siswa."
        ],
        kunci: 2, // C
        pembahasanBenar: "Pola scatterplot kurvilinear (huruf U terbalik) membuktikan bahwa asumsi linearitas tidak terpenuhi. Korelasi Pearson dan regresi linear sederhana hanya menangkap hubungan garis lurus (bahkan r dapat mendekati nol pada kurva U terbalik simetris). Tindak lanjut yang tepat adalah mempertimbangkan model regresi non-linear (misalnya kuadratik/polinomial) atau transformasi variabel.",
        alasanSalah: [
          "Pola huruf U terbalik adalah hubungan kuadratik/kurvilinear, sehingga asumsi linearitas jelas tidak terpenuhi.",
          "Kasus ini membahas pola hubungan dua variabel kontinu (linearitas), bukan perbandingan varians antarkelompok dengan koreksi Welch.",
          "",
          "Pola U terbalik pada scatterplot berkaitan dengan pelanggaran linearitas, dan membuang data pengamatan yang sah menyalahi etika metodologi.",
          "Pada pola U terbalik, koefisien korelasi linear r justru bisa sangat mendekati nol dan tidak signifikan, serta ukuran sampel tidak menjadikan kurva lengkung berubah menjadi linear."
        ]
      },

      // ==================== CPMK 2 · Sub-CPMK 2.1 (Soal 18–23) ====================
      {
        id: 18,
        topik: "CPMK 2 · Sub-CPMK 2.1 — Uji-t (t-Test) & Ukuran Efek (C4)",
        pertanyaan: `
          <p>Nilai KKM mata pelajaran Fisika adalah 70. Seorang guru ingin mengetahui apakah rata-rata hasil belajar 30 siswa yang belajar dengan simulasi virtual berbeda dari KKM. Data berdistribusi normal. Output <em>One-Sample t-Test</em> (test value = 70, &alpha; = 0,05) adalah sebagai berikut.</p>
          <div class="table-wrap">
            <div class="table-caption">One-Sample Test</div>
            <table class="stat-table">
              <thead>
                <tr><th>Variabel</th><th>n</th><th>Mean</th><th>SD</th><th>t</th><th>df</th><th>Sig. (2-tailed)</th><th>Mean diff.</th></tr>
              </thead>
              <tbody>
                <tr><td>Hasil belajar</td><td>30</td><td>74,20</td><td>8,00</td><td>2,876</td><td>29</td><td>0,007</td><td>4,20</td></tr>
              </tbody>
            </table>
          </div>
          <p>Kesimpulan yang tepat adalah ....</p>
        `,
        opsi: [
          "H₀ diterima; rata-rata hasil belajar sama dengan KKM karena selisihnya hanya 4,20.",
          "H₀ diterima karena Sig. 0,007 lebih kecil daripada 0,05.",
          "H₀ ditolak; rata-rata hasil belajar siswa signifikan lebih rendah daripada KKM.",
          "H₀ ditolak; ketuntasan klasikal siswa mencapai 74,2%.",
          "H₀ ditolak; rata-rata hasil belajar siswa berbeda signifikan dari KKM dan lebih tinggi daripada 70."
        ],
        kunci: 4, // E
        pembahasanBenar: "Hipotesis: H₀: μ = 70 vs H₁: μ ≠ 70. Karena Sig. (2-tailed) = 0,007 < 0,05, maka H₀ ditolak. Nilai rata-rata sampel (74,20) dan Mean difference positif (+4,20) menunjukkan bahwa rata-rata hasil belajar siswa berbeda signifikan dan lebih tinggi daripada KKM 70.",
        alasanSalah: [
          "Signifikansi tidak dinilai dari kesan subjektif kecilnya selisih 4,20, melainkan dari p-value (0,007 < 0,05) yang menolak H₀.",
          "Apabila Sig. < α (0,007 < 0,05), keputusan statistik yang benar adalah menolak H₀, bukan menerima H₀.",
          "Arah kesimpulan salah karena rata-rata siswa 74,20 lebih tinggi (+4,20) daripada KKM 70, bukan lebih rendah.",
          "Angka 74,20 adalah nilai rata-rata skor (mean), bukan persentase jumlah siswa yang tuntas (ketuntasan klasikal).",
          ""
        ]
      },
      {
        id: 19,
        topik: "CPMK 2 · Sub-CPMK 2.1 — Uji-t (t-Test) & Ukuran Efek (C3)",
        pertanyaan: `<p>Seorang guru ingin mengetahui apakah terdapat perbedaan kemampuan pemecahan masalah materi Hukum Gravitasi antara siswa yang belajar dengan model <em>Problem Based Learning</em> (kelas XI-1, <em>n</em> = 32) dan siswa yang belajar dengan model konvensional (kelas XI-2, <em>n</em> = 32). Data kedua kelas berdistribusi normal dan homogen. Uji statistik yang paling tepat adalah ....</p>`,
        opsi: [
          "One-Sample t-Test.",
          "Paired Samples t-Test.",
          "Korelasi Pearson Product Moment.",
          "Independent Samples t-Test.",
          "Two-Way ANOVA."
        ],
        kunci: 3, // D
        pembahasanBenar: "Penelitian membandingkan rata-rata satu variabel terikat berskala interval/rasio antara dua kelompok yang saling bebas/independen (siswa kelas XI-1 berbeda dengan siswa kelas XI-2) serta memenuhi asumsi normalitas dan homogenitas, sehingga uji yang tepat adalah Independent Samples t-Test.",
        alasanSalah: [
          "One-Sample t-Test hanya digunakan untuk membandingkan rata-rata satu kelompok terhadap suatu nilai patokan/konstanta.",
          "Paired Samples t-Test digunakan untuk dua pengukuran berpasangan pada subjek yang sama (misal pretest vs posttest satu kelas).",
          "Korelasi Pearson digunakan untuk menguji hubungan antara dua variabel kontinu, bukan perbedaan dua kelompok perlakuan.",
          "",
          "Two-Way ANOVA digunakan apabila terdapat dua variabel bebas/faktor sekaligus (misalnya model pembelajaran × kemampuan awal)."
        ]
      },
      {
        id: 20,
        topik: "CPMK 2 · Sub-CPMK 2.1 — Uji-t (t-Test) & Ukuran Efek (C4)",
        pertanyaan: `
          <p>Kemampuan pemecahan masalah siswa kelas eksperimen dan kelas kontrol dibandingkan dengan <em>Independent Samples t-Test</em> (&alpha; = 0,05). Output JASP/SPSS ditampilkan berikut.</p>
          <div class="table-wrap">
            <div class="table-caption">Group Statistics</div>
            <table class="stat-table">
              <thead>
                <tr><th>Kelas</th><th>N</th><th>Mean</th><th>SD</th><th>SE Mean</th></tr>
              </thead>
              <tbody>
                <tr><td>Eksperimen</td><td>30</td><td>82,40</td><td>8,10</td><td>1,479</td></tr>
                <tr><td>Kontrol</td><td>30</td><td>75,57</td><td>8,35</td><td>1,524</td></tr>
              </tbody>
            </table>
          </div>
          <div class="table-wrap">
            <div class="table-caption">Independent Samples Test</div>
            <table class="stat-table">
              <thead>
                <tr><th>Asumsi Varians</th><th>Levene F</th><th>Sig.</th><th>t</th><th>df</th><th>Sig. (2-tailed)</th><th>Mean diff.</th><th>SE diff.</th></tr>
              </thead>
              <tbody>
                <tr><td>Equal variances assumed</td><td>0,214</td><td>0,645</td><td>3,216</td><td>58</td><td>0,002</td><td>6,83</td><td>2,124</td></tr>
                <tr><td>Equal variances not assumed</td><td></td><td></td><td>3,216</td><td>57,95</td><td>0,002</td><td>6,83</td><td>2,124</td></tr>
              </tbody>
            </table>
          </div>
          <p>Kesimpulan yang benar berdasarkan output tersebut adalah ....</p>
        `,
        opsi: [
          "Varians tidak homogen sehingga hasil uji t tidak valid.",
          "Varians homogen (baris Equal variances assumed) dan Sig. (2-tailed) = 0,002 < 0,05, sehingga H₀ ditolak; rata-rata kelas eksperimen signifikan lebih tinggi.",
          "Tidak ada perbedaan signifikan karena Sig. Levene (0,645) > 0,05.",
          "Tidak ada perbedaan signifikan karena selisih rata-rata (6,83) tergolong kecil.",
          "Ada perbedaan signifikan, tetapi rata-rata kelas kontrol lebih tinggi daripada kelas eksperimen."
        ],
        kunci: 1, // B
        pembahasanBenar: "Tahap 1: Uji Levene menghasilkan Sig. = 0,645 > 0,05 sehingga varians kedua kelas homogen, maka gunakan baris 'Equal variances assumed'. Tahap 2: Pada baris tersebut diperoleh t(58) = 3,216 dengan Sig. (2-tailed) = 0,002 < 0,05 sehingga H₀ ditolak. Karena Mean kelas eksperimen (82,40) > kelas kontrol (75,57), rata-rata kelas eksperimen signifikan lebih tinggi.",
        alasanSalah: [
          "Nilai Sig. Levene 0,645 > 0,05 menunjukkan varians homogen, dan meskipun tidak homogen uji t tetap valid lewat baris Welch.",
          "",
          "Sig. Levene (0,645) hanya menguji kesamaan varians, bukan menguji perbedaan rata-rata (yang dilihat dari Sig. 2-tailed = 0,002).",
          "Selisih 6,83 poin dengan SE 2,124 menghasilkan t = 3,216 dan p = 0,002 < 0,05, yang secara statistik terbukti signifikan.",
          "Rata-rata kelas eksperimen adalah 82,40 sedangkan kelas kontrol 75,57, sehingga kelas eksperimen yang lebih tinggi."
        ]
      },
      {
        id: 21,
        topik: "CPMK 2 · Sub-CPMK 2.1 — Uji-t (t-Test) & Ukuran Efek (C4)",
        pertanyaan: `
          <p>Sebanyak 25 siswa mengikuti pretest dan posttest materi Gelombang Bunyi sebelum dan sesudah pembelajaran berbasis praktikum virtual. Selisih skor berdistribusi normal. Output <em>Paired Samples t-Test</em> (&alpha; = 0,05) berikut diperoleh.</p>
          <div class="table-wrap">
            <div class="table-caption">Paired Samples Test</div>
            <table class="stat-table">
              <thead>
                <tr><th>Pasangan</th><th>Mean</th><th>SD</th><th>SE Mean</th><th>CI 95% bawah</th><th>CI 95% atas</th><th>t</th><th>df</th><th>Sig. (2-tailed)</th></tr>
              </thead>
              <tbody>
                <tr><td>Pretest &minus; Posttest</td><td>&minus;18,40</td><td>9,20</td><td>1,84</td><td>&minus;22,20</td><td>&minus;14,60</td><td>&minus;10,000</td><td>24</td><td>&lt; 0,001</td></tr>
              </tbody>
            </table>
          </div>
          <p>Interpretasi yang paling tepat adalah ....</p>
        `,
        opsi: [
          "Ada perbedaan signifikan; rata-rata posttest lebih tinggi 18,40 poin daripada pretest (tanda negatif muncul karena pretest dikurangi posttest).",
          "Tidak ada peningkatan hasil belajar karena nilai t bertanda negatif.",
          "Ada perbedaan signifikan; rata-rata pretest lebih tinggi 18,40 poin daripada posttest.",
          "Tidak ada perbedaan signifikan karena SD selisih (9,20) lebih besar daripada SE (1,84).",
          "Ada perbedaan tetapi tidak signifikan karena interval kepercayaan tidak memuat angka 0."
        ],
        kunci: 0, // A
        pembahasanBenar: "Karena pasangan disusun sebagai Pretest − Posttest, nilai Mean = −18,40 berarti rata-rata Posttest lebih tinggi 18,40 poin dibandingkan Pretest. Nilai Sig. (2-tailed) < 0,001 (< 0,05) dan CI 95% [−22,20; −14,60] yang tidak memuat 0 membuktikan peningkatan tersebut signifikan secara statistik.",
        alasanSalah: [
          "",
          "Tanda negatif pada t (−10,000) semata-mata mengikuti urutan pengurangan (Pretest − Posttest), justru menunjukkan kenaikan skor pada posttest.",
          "Jika pretest lebih tinggi daripada posttest, maka selisih (Pretest − Posttest) akan bertanda positif (+18,40), bukan negatif.",
          "SD memang selalu lebih besar daripada SE (karena SE = SD / √n = 9,20 / 5 = 1,84), dan hal itu tidak menyatakan ketidakbermaknaan hasil.",
          "Interval kepercayaan 95% selisih yang tidak memuat angka 0 justru membuktikan bahwa perbedaan tersebut signifikan pada α = 0,05."
        ]
      },
      {
        id: 22,
        topik: "CPMK 2 · Sub-CPMK 2.1 — Uji-t (t-Test) & Ukuran Efek (C3)",
        pertanyaan: `<p>Pada penelitian di kelas eksperimen, rata-rata skor pretest materi Listrik Statis adalah <strong>40</strong> dan rata-rata posttest <strong>76</strong>, dengan skor maksimum ideal <strong>100</strong>. Nilai <em>N-Gain</em> (<em>g</em>) dan kategorinya menurut Hake (<em>g</em> &gt; 0,7: tinggi; 0,3 &le; <em>g</em> &le; 0,7: sedang; <em>g</em> &lt; 0,3: rendah) adalah ....</p>`,
        opsi: [
          "0,36; sedang",
          "0,47; sedang",
          "0,60; sedang",
          "0,60; tinggi",
          "0,90; tinggi"
        ],
        kunci: 2, // C
        pembahasanBenar: "Rumus N-Gain menurut Hake: g = (Skor Posttest − Skor Pretest) / (Skor Maksimum − Skor Pretest) = (76 − 40) / (100 − 40) = 36 / 60 = 0,60. Berdasarkan kriteria Hake (0,3 ≤ g ≤ 0,7), nilai 0,60 termasuk kategori sedang.",
        alasanSalah: [
          "0,36 diperoleh dari 36 / 100 (lupa mengurangi skor maksimum 100 dengan skor pretest 40 pada penyebut).",
          "0,47 diperoleh dari 36 / 76 (keliru menggunakan skor posttest sebagai pembagi).",
          "",
          "Perhitungan g = 0,60 sudah benar, tetapi salah kategori karena kategori tinggi mensyaratkan g > 0,7.",
          "0,90 diperoleh dari 36 / 40 (keliru menghitung kenaikan relatif terhadap pretest, bukan terhadap ruang peningkatan maksimum)."
        ]
      },
      {
        id: 23,
        topik: "CPMK 2 · Sub-CPMK 2.1 — Uji-t (t-Test) & Ukuran Efek (C3)",
        pertanyaan: `<p><em>Independent Samples t-Test</em> menunjukkan perbedaan signifikan (<em>p</em> &lt; 0,05) antara kelas eksperimen (<em>n</em> = 30; mean = 80; SD = 9) dan kelas kontrol (<em>n</em> = 30; mean = 75; SD = 11). Besar efek <em>Cohen’s d</em> dan interpretasinya (<em>d</em> &lt; 0,2: sangat kecil; 0,2–0,49: kecil; 0,5–0,79: sedang; &ge; 0,8: besar) adalah ....</p>`,
        opsi: [
          "d ≈ 0,05; sangat kecil",
          "d ≈ 0,25; kecil",
          "d ≈ 0,50; sedang",
          "d ≈ 1,00; besar",
          "d ≈ 5,00; besar"
        ],
        kunci: 2, // C
        pembahasanBenar: "Untuk ukuran sampel sama (n₁ = n₂ = 30), standar deviasi gabungan (SD pooled) = √[(SD₁² + SD₂²) / 2] = √[(9² + 11²) / 2] = √[(81 + 121) / 2] = √101 ≈ 10,05. Maka Cohen’s d = (80 − 75) / 10,05 = 5 / 10,05 ≈ 0,50, yang berada pada rentang 0,5–0,79 (kategori sedang).",
        alasanSalah: [
          "0,05 diperoleh apabila selisih rata-rata (5) dibagi dengan varians gabungan (≈ 101) tanpa diakarkan terlebih dahulu.",
          "0,25 diperoleh apabila selisih rata-rata (5) keliru dibagi dengan penjumlahan langsung SD₁ + SD₂ (9 + 11 = 20).",
          "",
          "1,00 diperoleh apabila selisih rata-rata (5) dibagi dengan angka 5 (bukan SD gabungan 10,05).",
          "5,00 hanyalah selisih mentah rata-rata (80 − 75) yang belum distandardisasi dengan SD gabungan."
        ]
      },

      // ==================== CPMK 2 · Sub-CPMK 2.2 (Soal 24–25) ====================
      {
        id: 24,
        topik: "CPMK 2 · Sub-CPMK 2.2 — One-Way & Two-Way ANOVA (C3)",
        pertanyaan: `<p>Seorang peneliti ingin membandingkan keterampilan berpikir kritis siswa pada materi Fluida Statis yang diajar dengan tiga model: <em>Problem Based Learning</em> (kelas A), <em>Project Based Learning</em> (kelas B), dan konvensional (kelas C). Ketiga kelompok independen, serta data normal dan homogen. Uji hipotesis yang paling tepat adalah ....</p>`,
        opsi: [
          "One-Sample t-Test.",
          "Paired Samples t-Test.",
          "Independent Samples t-Test yang dilakukan berulang pada setiap pasang kelas.",
          "Korelasi Pearson Product Moment.",
          "One-Way ANOVA."
        ],
        kunci: 4, // E
        pembahasanBenar: "Membandingkan rata-rata satu variabel terikat kontinu pada tiga kelompok independen dari satu faktor/variabel bebas (model pembelajaran) yang memenuhi asumsi normalitas dan homogenitas menggunakan analisis varians satu jalur (One-Way ANOVA).",
        alasanSalah: [
          "One-Sample t-Test hanya untuk satu kelompok terhadap nilai konstanta acuan.",
          "Paired Samples t-Test hanya untuk dua pengukuran berpasangan pada kelompok subjek yang sama.",
          "Melakukan uji-t independen berulang kali antar pasangan (A-B, A-C, B-C) menyebabkan inflasi peluang galat tipe I (familywise error rate).",
          "Korelasi Pearson mengukur keeratan hubungan dua variabel kontinu, bukan perbandingan rata-rata tiga kelas.",
          ""
        ]
      },
      {
        id: 25,
        topik: "CPMK 2 · Sub-CPMK 2.2 — One-Way & Two-Way ANOVA (C4)",
        pertanyaan: `
          <p>Hasil belajar tiga kelompok (PBL, PjBL, dan konvensional; masing-masing <em>n</em> = 20) dianalisis dengan <em>One-Way ANOVA</em> dan menghasilkan tabel berikut (&alpha; = 0,05).</p>
          <div class="table-wrap">
            <div class="table-caption">ANOVA</div>
            <table class="stat-table">
              <thead>
                <tr><th>Sumber variasi</th><th>Sum of Squares</th><th>df</th><th>Mean Square</th><th>F</th><th>Sig.</th></tr>
              </thead>
              <tbody>
                <tr><td>Between Groups</td><td>840,00</td><td>2</td><td>420,00</td><td>5,250</td><td>0,008</td></tr>
                <tr><td>Within Groups</td><td>4560,00</td><td>57</td><td>80,00</td><td></td><td></td></tr>
                <tr><td>Total</td><td>5400,00</td><td>59</td><td></td><td></td><td></td></tr>
              </tbody>
            </table>
          </div>
          <p>Kesimpulan yang tepat adalah ....</p>
        `,
        opsi: [
          "Tidak ada perbedaan rata-rata antarkelompok karena F > 1.",
          "Ada perbedaan rata-rata yang signifikan setidaknya pada satu pasang kelompok, sehingga diperlukan uji lanjut (post hoc).",
          "Semua pasangan kelompok berbeda signifikan karena Sig. < 0,05.",
          "Ketiga kelompok memiliki rata-rata yang sama karena Sig. = 0,008 mendekati nol.",
          "Uji lanjut tidak diperlukan karena Sig. < 0,05."
        ],
        kunci: 1, // B
        pembahasanBenar: "Nilai F(2, 57) = 5,250 dengan Sig. = 0,008 < 0,05 membuat H₀ ditolak. Karena ANOVA merupakan uji omnibus (menyeluruh), penolakan H₀ hanya menyatakan bahwa minimal terdapat satu pasang kelompok yang berbeda rata-ratanya secara signifikan, sehingga harus dilanjutkan dengan uji post hoc untuk mengidentifikasi pasangan yang berbeda.",
        alasanSalah: [
          "Nilai F yang jauh di atas 1 dengan Sig. < 0,05 justru mengindikasikan variasi antarkelompok signifikan lebih besar daripada dalam kelompok.",
          "",
          "Sig. < 0,05 pada ANOVA tidak otomatis berarti seluruh pasangan (ketiga pasang) berbeda signifikan; bisa saja hanya satu pasang yang berbeda.",
          "Sig. = 0,008 < 0,05 berarti H₀ (ketiga rata-rata sama) ditolak, bukan diterima.",
          "Justru ketika ANOVA menghasilkan Sig. < 0,05 (signifikan), uji lanjut (post hoc) wajib dilakukan."
        ]
      },
      // ==================== CPMK 2 · Sub-CPMK 2.2 (Soal 26–29) ====================
      {
        id: 26,
        topik: "CPMK 2 · Sub-CPMK 2.2 — One-Way & Two-Way ANOVA (C3)",
        pertanyaan: `<p>Pada analisis <em>One-Way ANOVA</em> terhadap hasil belajar tiga kelompok (<em>n</em> = 20 per kelompok) diketahui <strong>Sum of Squares Between Groups = 840</strong> dan <strong>Sum of Squares Total = 5400</strong>. Besar efek <em>Eta Squared</em> (&eta;&sup2;) dan interpretasinya (&eta;&sup2; &lt; 0,01: diabaikan; 0,01–0,059: kecil; 0,06–0,139: sedang; &ge; 0,14: besar) adalah ....</p>`,
        opsi: [
          "0,016; kecil",
          "0,060; sedang",
          "0,156; besar",
          "0,184; besar",
          "0,840; besar"
        ],
        kunci: 2, // C
        pembahasanBenar: "Rumus Eta Squared: η² = SS Between / SS Total = 840 / 5400 = 0,1555... ≈ 0,156. Karena 0,156 ≥ 0,14 (pedoman Cohen), besar efek termasuk kategori besar (model pembelajaran menjelaskan sekitar 15,6% variasi hasil belajar).",
        alasanSalah: [
          "0,016 meleset satu orde desimal (seolah membagi dengan 54.000).",
          "0,060 tidak sesuai dengan hasil pembagian 840 / 5400.",
          "",
          "0,184 diperoleh dari 840 / 4560 (keliru membagi SS Between dengan SS Within, bukan SS Total).",
          "0,840 hanya menggeser desimal angka 840 tanpa membaginya dengan SS Total 5400."
        ]
      },
      {
        id: 27,
        topik: "CPMK 2 · Sub-CPMK 2.2 — One-Way & Two-Way ANOVA (C4)",
        pertanyaan: `
          <p>Setelah <em>One-Way ANOVA</em> signifikan dan varians homogen, dilakukan uji lanjut <em>Tukey HSD</em>. Rata-rata hasil belajar: PBL = 83; PjBL = 80; konvensional = 74 (masing-masing <em>n</em> = 20).</p>
          <div class="table-wrap">
            <div class="table-caption">Multiple Comparisons (Tukey HSD)</div>
            <table class="stat-table">
              <thead>
                <tr><th>(I) Kelompok</th><th>(J) Kelompok</th><th>Mean diff. (I&minus;J)</th><th>Std. Error</th><th>Sig.</th></tr>
              </thead>
              <tbody>
                <tr><td>PBL</td><td>PjBL</td><td>3,00</td><td>2,828</td><td>0,542</td></tr>
                <tr><td>PBL</td><td>Konvensional</td><td>9,00</td><td>2,828</td><td>0,007</td></tr>
                <tr><td>PjBL</td><td>Konvensional</td><td>6,00</td><td>2,828</td><td>0,094</td></tr>
              </tbody>
            </table>
          </div>
          <p>Pasangan kelompok yang berbeda signifikan pada &alpha; = 0,05 adalah ....</p>
        `,
        opsi: [
          "PBL dengan PjBL saja",
          "PjBL dengan konvensional saja",
          "PBL dengan PjBL dan PBL dengan konvensional",
          "PBL dengan konvensional saja",
          "ketiga pasangan kelompok"
        ],
        kunci: 3, // D
        pembahasanBenar: "Pada tabel Multiple Comparisons (Tukey HSD), pasangan kelompok yang berbeda signifikan adalah pasangan yang memiliki nilai Sig. < 0,05. Hanya pasangan PBL dengan Konvensional yang memiliki Sig. = 0,007 (< 0,05), sedangkan PBL–PjBL (Sig. = 0,542) dan PjBL–Konvensional (Sig. = 0,094) tidak signifikan.",
        alasanSalah: [
          "Pasangan PBL dengan PjBL memiliki Sig. = 0,542 > 0,05 sehingga perbedaannya tidak signifikan.",
          "Pasangan PjBL dengan konvensional memiliki Sig. = 0,094 > 0,05 sehingga belum signifikan pada α = 0,05.",
          "Pasangan PBL dengan PjBL tidak signifikan (Sig. = 0,542 > 0,05).",
          "",
          "Dua dari tiga pasangan memiliki nilai Sig. di atas 0,05 sehingga tidak berbeda signifikan."
        ]
      },
      {
        id: 28,
        topik: "CPMK 2 · Sub-CPMK 2.2 — One-Way & Two-Way ANOVA (C4)",
        pertanyaan: `
          <p>Penelitian eksperimen pada 80 siswa menguji pengaruh model pembelajaran (inkuiri terbimbing vs konvensional) dan kemampuan awal (tinggi vs rendah; masing-masing sel <em>n</em> = 20) terhadap hasil belajar Optik dengan <em>Two-Way ANOVA</em> (&alpha; = 0,05).</p>
          <div class="table-wrap">
            <div class="table-caption">Tests of Between-Subjects Effects</div>
            <table class="stat-table">
              <thead>
                <tr><th>Sumber variasi</th><th>Sum of Squares</th><th>df</th><th>Mean Square</th><th>F</th><th>Sig.</th></tr>
              </thead>
              <tbody>
                <tr><td>Model pembelajaran</td><td>1000,00</td><td>1</td><td>1000,00</td><td>20,000</td><td>&lt; 0,001</td></tr>
                <tr><td>Kemampuan awal</td><td>2400,00</td><td>1</td><td>2400,00</td><td>48,000</td><td>&lt; 0,001</td></tr>
                <tr><td>Model &times; Kemampuan awal</td><td>24,00</td><td>1</td><td>24,00</td><td>0,480</td><td>0,490</td></tr>
                <tr><td>Error</td><td>3800,00</td><td>76</td><td>50,00</td><td></td><td></td></tr>
                <tr><td>Corrected Total</td><td>7224,00</td><td>79</td><td></td><td></td><td></td></tr>
              </tbody>
            </table>
          </div>
          <p>Interpretasi yang paling tepat adalah ....</p>
        `,
        opsi: [
          "Model dan kemampuan awal masing-masing berpengaruh signifikan, dan interaksinya tidak signifikan sehingga pengaruh model relatif konsisten pada kedua tingkat kemampuan awal.",
          "Terdapat interaksi signifikan sehingga pengaruh model bergantung pada kemampuan awal.",
          "Model dan kemampuan awal tidak berpengaruh karena F interaksi < 1.",
          "Hanya kemampuan awal yang berpengaruh signifikan terhadap hasil belajar.",
          "Interaksi tidak signifikan sehingga model pembelajaran tidak berpengaruh."
        ],
        kunci: 0, // A
        pembahasanBenar: "Efek utama Model pembelajaran signifikan (F = 20,000; Sig. < 0,001) dan Kemampuan awal juga signifikan (F = 48,000; Sig. < 0,001). Sementara itu, interaksi Model × Kemampuan awal tidak signifikan (F = 0,480; Sig. = 0,490 > 0,05), yang berarti keunggulan model inkuiri terbimbing berlaku konsisten baik pada kelompok kemampuan awal tinggi maupun rendah.",
        alasanSalah: [
          "",
          "Nilai Sig. baris interaksi Model × Kemampuan awal adalah 0,490 (> 0,05), artinya tidak terdapat interaksi signifikan.",
          "Efek utama dan efek interaksi diuji secara terpisah; F interaksi < 1 tidak membatalkan signifikansi kedua efek utama.",
          "Model pembelajaran juga berpengaruh signifikan dengan F = 20,000 dan Sig. < 0,001.",
          "Tidak adanya interaksi hanya menunjukkan efek model tidak bergantung pada level kemampuan awal, bukan berarti model tidak berpengaruh."
        ]
      },
      {
        id: 29,
        topik: "CPMK 2 · Sub-CPMK 2.2 — One-Way & Two-Way ANOVA (C5)",
        pertanyaan: `
          <p>Penelitian eksperimen dengan desain 2 &times; 2 menguji pengaruh model pembelajaran (inkuiri terbimbing vs konvensional) dan kemampuan awal (tinggi vs rendah) terhadap hasil belajar Optik (<em>n</em> = 20 per sel; <em>N</em> = 80). Hasil <em>Two-Way ANOVA</em> (&alpha; = 0,05) dan rata-rata tiap sel adalah sebagai berikut.</p>
          <div class="table-wrap">
            <div class="table-caption">Rata-rata Hasil Belajar per Sel</div>
            <table class="stat-table">
              <thead>
                <tr><th>Model pembelajaran</th><th>Kemampuan awal tinggi</th><th>Kemampuan awal rendah</th></tr>
              </thead>
              <tbody>
                <tr><td>Inkuiri terbimbing</td><td>85</td><td>78</td></tr>
                <tr><td>Konvensional</td><td>84</td><td>68</td></tr>
              </tbody>
            </table>
          </div>
          <div class="table-wrap">
            <div class="table-caption">Tests of Between-Subjects Effects</div>
            <table class="stat-table">
              <thead>
                <tr><th>Sumber variasi</th><th>Sum of Squares</th><th>df</th><th>Mean Square</th><th>F</th><th>Sig.</th></tr>
              </thead>
              <tbody>
                <tr><td>Model pembelajaran</td><td>605,00</td><td>1</td><td>605,00</td><td>12,100</td><td>0,001</td></tr>
                <tr><td>Kemampuan awal</td><td>2645,00</td><td>1</td><td>2645,00</td><td>52,900</td><td>&lt; 0,001</td></tr>
                <tr><td>Model &times; Kemampuan awal</td><td>405,00</td><td>1</td><td>405,00</td><td>8,100</td><td>0,006</td></tr>
                <tr><td>Error</td><td>3800,00</td><td>76</td><td>50,00</td><td></td><td></td></tr>
              </tbody>
            </table>
          </div>
          <p>Interpretasi yang paling tepat adalah ....</p>
        `,
        opsi: [
          "Tidak ada interaksi karena kedua efek utama signifikan.",
          "Interaksi signifikan dan keunggulan model inkuiri lebih besar pada kemampuan awal tinggi.",
          "Tidak ada interaksi karena Sig. interaksi (0,006) < 0,05.",
          "Interaksi signifikan: keunggulan model inkuiri tampak jelas pada kemampuan awal rendah (selisih 10 poin) tetapi hampir tidak ada pada kemampuan awal tinggi (selisih 1 poin); efek utama ditafsirkan hati-hati dan dilanjutkan dengan analisis simple effects.",
          "Interaksi signifikan sehingga cukup melaporkan efek utama model tanpa analisis lanjutan."
        ],
        kunci: 3, // D
        pembahasanBenar: "Baris interaksi Model × Kemampuan awal memiliki F = 8,100 dan Sig. = 0,006 < 0,05 (interaksi signifikan). Dari tabel rata-rata sel, pada kemampuan awal rendah model inkuiri unggul 10 poin (78 vs 68), sedangkan pada kemampuan awal tinggi selisihnya hanya 1 poin (85 vs 84). Ketika interaksi signifikan, efek utama tidak boleh ditafsirkan secara terpisah begitu saja, melainkan perlu dilanjutkan dengan uji efek sederhana (simple effects).",
        alasanSalah: [
          "Signifikannya kedua efek utama sama sekali tidak meniadakan keberadaan efek interaksi.",
          "Pada kemampuan awal tinggi selisihnya hanya 1 poin (85 − 84), jauh lebih kecil dibandingkan pada kemampuan awal rendah (78 − 68 = 10 poin).",
          "Nilai Sig. interaksi = 0,006 < 0,05 justru berarti H₀ ditolak sehingga terdapat interaksi yang signifikan.",
          "",
          "Melaporkan efek utama saja saat interaksi signifikan akan menyesatkan karena keunggulan model tidak merata di setiap level kemampuan awal."
        ]
      },

      // ==================== CPMK 3 · Sub-CPMK 3.1 (Soal 30–35) ====================
      {
        id: 30,
        topik: "CPMK 3 · Sub-CPMK 3.1 — Korelasi Pearson & Regresi Linear (C3)",
        pertanyaan: `<p>Seorang peneliti ingin mengetahui hubungan antara motivasi belajar (skor angket, skala interval) dan hasil belajar Fisika (nilai tes, skala rasio) pada 30 siswa. Kedua variabel berdistribusi normal dan hubungannya linear. Teknik analisis yang paling tepat adalah ....</p>`,
        opsi: [
          "Uji Chi-kuadrat.",
          "Paired Samples t-Test.",
          "One-Way ANOVA.",
          "Uji Mann-Whitney U.",
          "Korelasi Pearson Product Moment."
        ],
        kunci: 4, // E
        pembahasanBenar: "Untuk menguji arah dan kekuatan hubungan (asosiasi) antara dua variabel kuantitatif kontinu (interval/rasio) yang memenuhi asumsi normalitas dan linearitas, teknik parametrik yang tepat adalah Korelasi Pearson Product Moment.",
        alasanSalah: [
          "Uji Chi-kuadrat digunakan untuk menguji asosiasi data kategorik (skala nominal) dalam tabel kontingensi.",
          "Paired Samples t-Test menguji perbedaan rata-rata dua pengukuran berpasangan, bukan keeratan hubungan dua variabel berbeda.",
          "One-Way ANOVA menguji perbedaan rata-rata tiga kelompok atau lebih.",
          "Mann-Whitney U adalah uji non-parametrik untuk perbedaan dua kelompok independen."
        ]
      },
      {
        id: 31,
        topik: "CPMK 3 · Sub-CPMK 3.1 — Korelasi Pearson & Regresi Linear (C3)",
        pertanyaan: `
          <p>Hasil analisis korelasi Pearson antara motivasi belajar dan hasil belajar Fisika diperlihatkan berikut (&alpha; = 0,05). Kriteria kekuatan korelasi: 0,00–0,199 sangat rendah; 0,20–0,399 rendah; 0,40–0,599 sedang; 0,60–0,799 kuat; 0,80–1,000 sangat kuat.</p>
          <div class="table-wrap">
            <div class="table-caption">Correlations</div>
            <table class="stat-table">
              <thead>
                <tr><th>Pasangan variabel</th><th>Pearson r</th><th>Sig. (2-tailed)</th><th>N</th></tr>
              </thead>
              <tbody>
                <tr><td>Motivasi belajar &ndash; Hasil belajar</td><td>0,720</td><td>&lt; 0,001</td><td>30</td></tr>
              </tbody>
            </table>
          </div>
          <p>Interpretasi yang paling tepat adalah ....</p>
        `,
        opsi: [
          "Terdapat korelasi positif yang lemah dan tidak signifikan.",
          "Terdapat korelasi positif yang kuat dan signifikan; semakin tinggi motivasi belajar, cenderung semakin tinggi hasil belajar.",
          "Terdapat korelasi negatif yang kuat dan signifikan.",
          "Terdapat korelasi positif yang sangat kuat dan signifikan.",
          "Terdapat korelasi positif yang sedang dan tidak signifikan."
        ],
        kunci: 1, // B
        pembahasanBenar: "Koefisien r = +0,720 bertanda positif (hubungan searah), berada pada rentang 0,60–0,799 (kategori kuat), dan memiliki Sig. (2-tailed) < 0,001 < 0,05 (signifikan). Artinya semakin tinggi motivasi belajar siswa, cenderung semakin tinggi pula hasil belajar Fisikanya.",
        alasanSalah: [
          "Nilai r = 0,720 tergolong kuat (bukan lemah) dan Sig. < 0,001 berarti signifikan.",
          "",
          "Nilai r = +0,720 bertanda positif, bukan negatif.",
          "Kategori sangat kuat memerlukan nilai r pada rentang 0,80–1,000, sedangkan 0,720 berada di kategori kuat.",
          "Kategori sedang adalah 0,40–0,599 dan uji ini signifikan (Sig. < 0,001 < 0,05)."
        ]
      },
      {
        id: 32,
        topik: "CPMK 3 · Sub-CPMK 3.1 — Korelasi Pearson & Regresi Linear (C4)",
        pertanyaan: `<p>Pada 25 mahasiswa, jumlah ketidakhadiran praktikum Fisika Dasar berkorelasi dengan nilai praktikum sebesar <strong><em>r</em> = &minus;0,65</strong> dengan <strong>Sig. (2-tailed) &lt; 0,001</strong>. Kesimpulan yang paling tepat (kriteria: 0,60–0,799 kuat) adalah ....</p>`,
        opsi: [
          "Terdapat hubungan negatif yang kuat dan signifikan: semakin sering tidak hadir, nilai cenderung semakin rendah; korelasi ini tidak membuktikan hubungan sebab-akibat.",
          "Ketidakhadiran menyebabkan penurunan nilai praktikum sebesar 65%.",
          "Tidak ada hubungan antara ketidakhadiran dan nilai karena r bernilai negatif.",
          "Hubungan lemah karena tanda r negatif.",
          "Hubungan positif yang kuat karena |r| = 0,65 > 0,60."
        ],
        kunci: 0, // A
        pembahasanBenar: "Tanda negatif pada r = −0,65 menunjukkan arah hubungan berlawanan (semakin tinggi ketidakhadiran, nilai praktikum cenderung semakin rendah). Kekuatan hubungan ditentukan oleh nilai mutlak |r| = 0,65 yang termasuk kategori kuat (0,60–0,799), dengan Sig. < 0,001 (signifikan). Analisis korelasi hanya membuktikan keterkaitan/kovariasi, bukan kausalitas mutlak.",
        alasanSalah: [
          "",
          "Korelasi tidak serta-merta membuktikan sebab-akibat langsung, dan angka r = −0,65 bukan persentase penurunan (proporsi varians adalah r² = 42,25%).",
          "Nilai r negatif bukan berarti tidak ada hubungan, melainkan hubungan yang berlawanan arah (invers).",
          "Tanda negatif tidak menunjukkan lemahnya korelasi; kekuatan dilihat dari |−0,65| = 0,65 yang tergolong kuat.",
          "Meskipun kekuatannya diukur dari |r| = 0,65 (kuat), arah hubungannya tetap negatif, bukan positif."
        ]
      },
      {
        id: 33,
        topik: "CPMK 3 · Sub-CPMK 3.1 — Korelasi Pearson & Regresi Linear (C3)",
        pertanyaan: `
          <p>Analisis regresi linear sederhana dengan hasil belajar (Y) sebagai variabel terikat dan motivasi belajar (X) sebagai variabel bebas menghasilkan tabel koefisien berikut.</p>
          <div class="table-wrap">
            <div class="table-caption">Coefficients (Dependent Variable: Hasil belajar)</div>
            <table class="stat-table">
              <thead>
                <tr><th>Model</th><th>B</th><th>Std. Error</th><th>Beta</th><th>t</th><th>Sig.</th></tr>
              </thead>
              <tbody>
                <tr><td>(Constant)</td><td>24,500</td><td>4,950</td><td></td><td>4,949</td><td>&lt; 0,001</td></tr>
                <tr><td>Motivasi belajar</td><td>0,750</td><td>0,137</td><td>0,720</td><td>5,490</td><td>&lt; 0,001</td></tr>
              </tbody>
            </table>
          </div>
          <p>Hasil belajar yang diprediksi untuk siswa dengan skor motivasi belajar <strong>60</strong> adalah ....</p>
        `,
        opsi: [
          "25,25",
          "45,00",
          "60,75",
          "69,50",
          "84,50"
        ],
        kunci: 3, // D
        pembahasanBenar: "Dari kolom Unstandardized Coefficients (B), persamaan regresi linearnya adalah Ŷ = a + bX = 24,500 + 0,750X. Substitusi X = 60 menghasilkan Ŷ = 24,500 + 0,750(60) = 24,500 + 45,000 = 69,50.",
        alasanSalah: [
          "25,25 diperoleh karena hanya menjumlahkan konstanta a dengan koefisien b (24,50 + 0,75) tanpa mengalikan X = 60.",
          "45,00 hanya menghitung bX (0,75 × 60) dan melupakan penambahan konstanta 24,500.",
          "60,75 diperoleh karena menjumlahkan X dengan koefisien b (60 + 0,75).",
          "",
          "84,50 diperoleh karena langsung menjumlahkan konstanta dengan X (24,50 + 60) tanpa mengalikan X dengan koefisien 0,750."
        ]
      },
      {
        id: 34,
        topik: "CPMK 3 · Sub-CPMK 3.1 — Korelasi Pearson & Regresi Linear (C3)",
        pertanyaan: `
          <p>Model summary regresi linear sederhana antara motivasi belajar (X) dan hasil belajar (Y) pada 30 siswa adalah sebagai berikut.</p>
          <div class="table-wrap">
            <div class="table-caption">Model Summary</div>
            <table class="stat-table">
              <thead>
                <tr><th>R</th><th>R Square</th><th>Adjusted R Square</th><th>Std. Error of the Estimate</th></tr>
              </thead>
              <tbody>
                <tr><td>0,720</td><td>0,518</td><td>0,501</td><td>5,23</td></tr>
              </tbody>
            </table>
          </div>
          <p>Interpretasi koefisien determinasi yang tepat adalah ....</p>
        `,
        opsi: [
          "Motivasi belajar menjelaskan 72,0% variasi hasil belajar.",
          "Sebanyak 51,8% siswa memiliki motivasi belajar yang tinggi.",
          "Motivasi belajar menjelaskan 51,8% variasi hasil belajar, sedangkan 48,2% dijelaskan oleh faktor lain di luar model.",
          "Motivasi belajar menjelaskan 48,2% variasi hasil belajar.",
          "Model memprediksi hasil belajar dengan tingkat kesalahan sebesar 5,23%."
        ],
        kunci: 2, // C
        pembahasanBenar: "Koefisien determinasi (R Square = R² = 0,518) menyatakan proporsi varians variabel terikat yang dapat dijelaskan oleh variabel bebas dalam model, yaitu sebesar 51,8%. Sisanya (100% − 51,8% = 48,2%) dijelaskan oleh variabel/faktor lain di luar model regresi tersebut.",
        alasanSalah: [
          "Angka 0,720 adalah koefisien korelasi (R), bukan koefisien determinasi (R² = 0,720² = 0,518).",
          "R Square tidak menunjukkan persentase jumlah subjek/siswa, melainkan proporsi keragaman (varians) skor Y.",
          "",
          "48,2% adalah proporsi sisa (1 − R²) yang dijelaskan oleh faktor lain di luar motivasi belajar.",
          "Std. Error of the Estimate (5,23) dinyatakan dalam satuan asli variabel Y (poin skor hasil belajar), bukan dalam satuan persen (%)."
        ]
      },
      {
        id: 35,
        topik: "CPMK 3 · Sub-CPMK 3.1 — Korelasi Pearson & Regresi Linear (C4)",
        pertanyaan: `
          <p>Peneliti ingin mengetahui pengaruh durasi penggunaan gawai (X, jam per hari) terhadap hasil belajar Fisika (Y) pada 40 siswa. Hasil regresi linear sederhana (&alpha; = 0,05) ditampilkan berikut.</p>
          <div class="table-wrap">
            <div class="table-caption">Coefficients (Dependent Variable: Hasil belajar)</div>
            <table class="stat-table">
              <thead>
                <tr><th>Model</th><th>B</th><th>Std. Error</th><th>Beta</th><th>t</th><th>Sig.</th></tr>
              </thead>
              <tbody>
                <tr><td>(Constant)</td><td>85,000</td><td>2,100</td><td></td><td>40,476</td><td>&lt; 0,001</td></tr>
                <tr><td>Durasi gawai (jam/hari)</td><td>&minus;2,500</td><td>0,780</td><td>&minus;0,461</td><td>&minus;3,205</td><td>0,003</td></tr>
              </tbody>
            </table>
          </div>
          <p>Interpretasi koefisien regresi yang paling tepat adalah ....</p>
        `,
        opsi: [
          "Setiap tambahan 1 jam penggunaan gawai per hari, hasil belajar diprediksi naik 2,5 poin.",
          "Setiap tambahan 1 jam penggunaan gawai per hari, hasil belajar turun 2,5%.",
          "Pengaruh durasi gawai tidak signifikan karena koefisien bertanda negatif.",
          "Hasil belajar rata-rata seluruh siswa adalah 85 tanpa memandang durasi gawai.",
          "Setiap tambahan 1 jam penggunaan gawai per hari, hasil belajar diprediksi turun 2,5 poin, dan pengaruh ini signifikan (Sig. 0,003 < 0,05)."
        ],
        kunci: 4, // E
        pembahasanBenar: "Persamaan regresi adalah Ŷ = 85,000 − 2,500X. Koefisien kemiringan (slope) B = −2,500 berarti setiap kenaikan X sebesar 1 jam/hari memprediksi penurunan Y (hasil belajar) sebesar 2,5 poin. Nilai Sig. = 0,003 < 0,05 menunjukkan pengaruh negatif tersebut signifikan secara statistik.",
        alasanSalah: [
          "Tanda koefisien B adalah negatif (−2,500), sehingga hasil belajar diprediksi turun, bukan naik.",
          "Koefisien B dinyatakan dalam satuan variabel Y (poin nilai), bukan persentase (%).",
          "Tanda negatif menunjukkan arah pengaruh yang berlawanan, sedangkan signifikansi dilihat dari Sig. = 0,003 < 0,05 (signifikan).",
          "Konstanta 85,000 adalah nilai prediksi Y ketika X = 0 jam/hari (intersep), bukan rata-rata keseluruhan siswa.",
          ""
        ]
      },

      // ==================== CPMK 4 · Sub-CPMK 4.1 (Soal 36–41) ====================
      {
        id: 36,
        topik: "CPMK 4 · Sub-CPMK 4.1 — Analisis Data Kualitatif (C2)",
        pertanyaan: `<p>Pernyataan yang paling tepat mengenai model analisis data kualitatif interaktif <strong>Miles dan Huberman</strong> adalah ....</p>`,
        opsi: [
          "Analisis dilakukan setelah seluruh data terkumpul dengan urutan kaku tanpa kembali ke lapangan.",
          "Tahapannya terdiri atas uji prasyarat, uji hipotesis, dan interpretasi hasil.",
          "Reduksi data adalah kegiatan menambah data sebanyak-banyaknya agar kesimpulan kuat.",
          "Reduksi data, penyajian data, dan penarikan kesimpulan/verifikasi berlangsung secara interaktif dan siklik bersama pengumpulan data.",
          "Penarikan kesimpulan dilakukan satu kali di akhir tanpa verifikasi."
        ],
        kunci: 3, // D
        pembahasanBenar: "Dalam model interaktif Miles dan Huberman, aktivitas analisis data kualitatif meliputi reduksi data (kondensasi data), penyajian data (data display), serta penarikan kesimpulan/verifikasi yang berlangsung secara terus-menerus, interaktif, dan siklik bersamaan dengan proses pengumpulan data.",
        alasanSalah: [
          "Analisis kualitatif Miles & Huberman tidak menunggu semua data selesai dikumpulkan secara kaku, melainkan berjalan sejak di lapangan.",
          "Uji prasyarat dan uji hipotesis merupakan tahapan analisis data kuantitatif inferensial, bukan kualitatif.",
          "Reduksi data adalah proses memilih, memfokuskan, menyederhanakan, dan mengabstraksikan data mentah, bukan menambah data.",
          "",
          "Kesimpulan awal dalam penelitian kualitatif bersifat tentatif dan harus terus diverifikasi selama penelitian berlangsung."
        ]
      },
      {
        id: 37,
        topik: "CPMK 4 · Sub-CPMK 4.1 — Analisis Data Kualitatif (C3)",
        pertanyaan: `<p>Seorang peneliti mewawancarai enam guru Fisika tentang kendala penerapan pembelajaran berdiferensiasi. Setelah transkrip selesai, ia memilih bagian yang relevan, memberi kode pada kutipan (misalnya “keterbatasan alat praktikum” dan “beban administrasi”), dan menyisihkan bagian yang tidak berkaitan dengan fokus penelitian. Kegiatan tersebut termasuk tahap ....</p>`,
        opsi: [
          "penyajian data.",
          "reduksi data.",
          "penarikan kesimpulan.",
          "triangulasi sumber.",
          "member check."
        ],
        kunci: 1, // B
        pembahasanBenar: "Kegiatan memilah transkrip yang relevan, melakukan pengodean (coding), memfokuskan tema awal, dan menyisihkan informasi yang tidak berkaitan dengan pertanyaan penelitian merupakan inti dari tahap reduksi data (data reduction / data condensation).",
        alasanSalah: [
          "Penyajian data adalah tahap menyusun informasi tereduksi ke dalam matriks, tabel, bagan, atau teks naratif terorganisasi.",
          "",
          "Penarikan kesimpulan adalah tahap memaknai pola hubungan, proposisi, atau temuan akhir serta memverifikasinya.",
          "Triangulasi sumber adalah teknik uji kredibilitas data dengan membandingkan informasi dari berbagai informan berbeda.",
          "Member check adalah pengecekan keabsahan data dengan mengonfirmasi hasil transkrip/tafsiran kepada partisipan."
        ]
      },
      {
        id: 38,
        topik: "CPMK 4 · Sub-CPMK 4.1 — Analisis Data Kualitatif (C3)",
        pertanyaan: `<p>Pasangan kegiatan dan tahap analisis Miles dan Huberman yang tepat adalah ....</p>`,
        opsi: [
          "Menyusun matriks tema beserta kutipan pendukung – penyajian data.",
          "Memberi kode pada transkrip wawancara – penarikan kesimpulan.",
          "Menyederhanakan catatan lapangan – penyajian data.",
          "Memeriksa konsistensi kesimpulan dengan data baru – reduksi data.",
          "Membuat diagram jaringan hubungan antartema – reduksi data."
        ],
        kunci: 0, // A
        pembahasanBenar: "Penyajian data (data display) dalam model Miles dan Huberman dilakukan dengan mengorganisasikan data yang telah direduksi ke dalam bentuk visual yang ringkas seperti matriks tema dan kutipan, tabel, grafik, atau bagan jaringan sehingga memudahkan penarikan kesimpulan.",
        alasanSalah: [
          "",
          "Memberi kode (coding) pada transkrip wawancara merupakan bagian dari tahap reduksi data, bukan penarikan kesimpulan.",
          "Menyederhanakan dan memfokuskan catatan lapangan merupakan kegiatan reduksi data, bukan penyajian data.",
          "Memeriksa konsistensi kesimpulan dengan bukti/data baru adalah kegiatan verifikasi pada tahap penarikan kesimpulan.",
          "Membuat diagram jaringan hubungan antartema merupakan bentuk penyajian data (network display), bukan reduksi data."
        ]
      },
      {
        id: 39,
        topik: "CPMK 4 · Sub-CPMK 4.1 — Analisis Data Kualitatif (C4)",
        pertanyaan: `<p>Seorang peneliti ingin mengidentifikasi, menganalisis, dan melaporkan pola-pola makna (tema) yang muncul dari transkrip wawancara mendalam 12 mahasiswa tentang persepsi mereka terhadap praktikum virtual. Pendekatan analisis kualitatif yang paling sesuai adalah ....</p>`,
        opsi: [
          "Analisis regresi linear sederhana.",
          "Analisis wacana kritis yang berfokus pada relasi kuasa dalam bahasa.",
          "Analisis naratif yang merekonstruksi alur kisah hidup satu individu.",
          "Uji Mann-Whitney U.",
          "Analisis tematik."
        ],
        kunci: 4, // E
        pembahasanBenar: "Analisis tematik (thematic analysis, misalnya menurut Braun & Clarke) adalah metode analisis kualitatif yang secara khusus bertujuan mengidentifikasi, mengorganisasikan, menganalisis, dan melaporkan pola-pola makna (tema) lintas kumpulan data kualitatif seperti transkrip wawancara.",
        alasanSalah: [
          "Regresi linear sederhana adalah teknik statistik kuantitatif untuk memprediksi variabel numerik.",
          "Analisis wacana kritis mengkaji ideologi, dominasi, dan relasi kekuasaan di balik penggunaan bahasa, bukan sekadar memetakan tema persepsi.",
          "Analisis naratif berfokus pada kronologi dan alur cerita pengalaman hidup personal secara utuh, bukan ekstraksi tema lintas 12 partisipan.",
          "Mann-Whitney U adalah uji statistik non-parametrik kuantitatif untuk membandingkan dua kelompok."
        ]
      },
      {
        id: 40,
        topik: "CPMK 4 · Sub-CPMK 4.1 — Analisis Data Kualitatif (C4)",
        pertanyaan: `<p>Seorang peneliti ingin menelaah secara sistematis lima buku teks Fisika SMA untuk mengetahui jenis dan frekuensi kemunculan representasi (gambar, grafik, dan persamaan) pada bab Gelombang. Pendekatan analisis yang paling sesuai adalah ....</p>`,
        opsi: [
          "Analisis tematik terhadap transkrip wawancara.",
          "Analisis naratif terhadap kisah hidup penulis buku.",
          "Analisis isi (content analysis).",
          "One-Way ANOVA.",
          "Analisis regresi."
        ],
        kunci: 2, // C
        pembahasanBenar: "Analisis isi (content analysis) adalah teknik penelitian yang digunakan untuk menelaah isi dokumen, buku teks, atau media komunikasi secara sistematis, objektif, dan terukur berdasarkan skema pengategorian serta penghitungan frekuensi kemunculan unit analisis.",
        alasanSalah: [
          "Sumber data penelitian ini adalah dokumen buku teks terstruktur dengan penghitungan frekuensi kategori, bukan transkrip wawancara.",
          "Fokus penelitian adalah isi representasi dalam buku ajar, bukan biografi atau kisah hidup penulisnya.",
          "",
          "One-Way ANOVA adalah uji hipotesis perbandingan rata-rata eksperimen/survei, bukan pendekatan telaah dokumen.",
          "Analisis regresi digunakan untuk memodelkan pengaruh antarvariabel kuantitatif, bukan mengklasifikasi isi buku teks."
        ]
      },
      {
        id: 41,
        topik: "CPMK 4 · Sub-CPMK 4.1 — Analisis Data Kualitatif (C3)",
        pertanyaan: `<p>Untuk memeriksa keabsahan data tentang penerapan model inkuiri, seorang peneliti membandingkan hasil wawancara dengan seorang guru Fisika, hasil observasi kelas, dan dokumen RPP milik guru yang sama. Teknik pemeriksaan keabsahan data yang digunakan adalah ....</p>`,
        opsi: [
          "triangulasi teknik.",
          "triangulasi sumber.",
          "triangulasi waktu.",
          "member check.",
          "audit trail."
        ],
        kunci: 0, // A
        pembahasanBenar: "Triangulasi teknik (atau triangulasi metode) menguji kredibilitas data dengan cara mengecek informasi kepada sumber yang sama (satu guru Fisika yang sama) menggunakan teknik pengumpulan data yang berbeda-beda, yaitu wawancara, observasi, dan studi dokumentasi (RPP).",
        alasanSalah: [
          "",
          "Triangulasi sumber dilakukan dengan menggunakan satu/beberapa teknik kepada sumber informan yang berbeda-beda (misal guru, siswa, kepala sekolah).",
          "Triangulasi waktu menguji kredibilitas data dengan melakukan pengumpulan data pada waktu atau situasi yang berbeda (pagi, siang, minggu berbeda).",
          "Member check adalah meminta informan memeriksa kembali kesesuaian rangkuman/tafsiran peneliti dengan maksud informan.",
          "Audit trail adalah penelusuran jejak rekam data mentah, catatan analisis, dan prosedur oleh auditor independen untuk menjamin dependabilitas."
        ]
      },

      // ==================== CPMK 5 · Sub-CPMK 5.1 (Soal 42–46) ====================
      {
        id: 42,
        topik: "CPMK 5 · Sub-CPMK 5.1 — Penyajian Hasil & Pembahasan (C2)",
        pertanyaan: `<p>Pada laporan penelitian eksperimen kuantitatif Pendidikan Fisika, urutan penyajian hasil analisis data yang paling logis adalah ....</p>`,
        opsi: [
          "uji hipotesis → deskripsi data → uji prasyarat analisis → pembahasan.",
          "deskripsi data → uji hipotesis → uji prasyarat analisis → pembahasan.",
          "pembahasan → uji hipotesis → deskripsi data → uji prasyarat analisis.",
          "deskripsi data → uji prasyarat analisis → uji hipotesis → pembahasan.",
          "uji prasyarat analisis → kesimpulan → deskripsi data → uji hipotesis."
        ],
        kunci: 3, // D
        pembahasanBenar: "Alur pelaporan kuantitatif yang sistematis dimulai dari: (1) deskripsi data (mean, SD, grafik) untuk memaparkan karakteristik sampel, (2) uji prasyarat analisis (normalitas, homogenitas) sebagai dasar penentuan jenis uji statistik, (3) uji hipotesis untuk menjawab rumusan masalah, lalu (4) pembahasan yang menginterpretasikan hasil secara teoretis dan empiris.",
        alasanSalah: [
          "Uji hipotesis tidak dapat dilakukan di awal sebelum karakteristik data dideskripsikan dan asumsi prasyaratnya terverifikasi.",
          "Uji prasyarat harus mendahului uji hipotesis karena pemilihan uji parametrik atau non-parametrik ditentukan oleh hasil uji prasyarat.",
          "Pembahasan tidak mungkin disajikan sebelum data dideskripsikan dan diuji.",
          "",
          "Kesimpulan baru dapat ditarik di bagian akhir setelah seluruh analisis dan pembahasan tuntas."
        ]
      },
      {
        id: 43,
        topik: "CPMK 5 · Sub-CPMK 5.1 — Penyajian Hasil & Pembahasan (C3)",
        pertanyaan: `<p>Hasil <em>Independent Samples t-Test</em>: kelas eksperimen (<em>M</em> = 82,40; <em>SD</em> = 8,10; <em>n</em> = 30), kelas kontrol (<em>M</em> = 75,57; <em>SD</em> = 8,35; <em>n</em> = 30); <em>t</em>(58) = 3,216; Sig. (2-tailed) = 0,002; Cohen’s <em>d</em> = 0,83. Penulisan hasil dalam laporan yang paling tepat adalah ....</p>`,
        opsi: [
          "Hasil belajar kelas eksperimen lebih baik daripada kelas kontrol (p < 0,05).",
          "Hasil belajar kelas eksperimen (M = 82,40; SD = 8,10) signifikan lebih tinggi daripada kelas kontrol (M = 75,57; SD = 8,35), t(58) = 3,22; p = 0,002; d = 0,83 (besar).",
          "Model pembelajaran terbukti 100% meningkatkan hasil belajar karena p = 0,002.",
          "Terdapat perbedaan signifikan dengan t = 0,002 dan p = 3,216.",
          "Hasil belajar kelas eksperimen (M = 82,40) lebih tinggi daripada kelas kontrol (M = 75,57); H₀ diterima karena p = 0,002."
        ],
        kunci: 1, // B
        pembahasanBenar: "Sesuai standar pelaporan ilmiah (gaya APA), penulisan hasil uji-t memuat statistik deskriptif tiap kelompok (Mean dan SD), nilai statistik uji beserta derajat kebebasan t(58) = 3,22, nilai probabilitas eksak p = 0,002, serta ukuran efek Cohen's d = 0,83 beserta kategorinya.",
        alasanSalah: [
          "Terlalu ringkas karena tidak mencantumkan rata-rata, simpangan baku, nilai statistik t, df, nilai p eksak, maupun ukuran efek.",
          "",
          "Klaim 'terbukti 100%' tidak ilmiah dalam statistika inferensial yang selalu mengandung peluang kekeliruan.",
          "Menukar nilai statistik hitung t (seharusnya 3,216) dengan nilai p (seharusnya 0,002; nilai peluang p tidak mungkin > 1).",
          "Kesimpulan hipotesis keliru karena p = 0,002 < 0,05 seharusnya membuat H₀ ditolak, bukan diterima."
        ]
      },
      {
        id: 44,
        topik: "CPMK 5 · Sub-CPMK 5.1 — Penyajian Hasil & Pembahasan (C5)",
        pertanyaan: `<p>Hasil penelitian menunjukkan kemampuan pemecahan masalah materi Fluida Statis pada kelas yang memakai <em>Problem Based Learning</em> signifikan lebih tinggi daripada kelas konvensional. Paragraf pembahasan yang paling baik adalah ....</p>`,
        opsi: [
          "Mengulang seluruh angka pada tabel hasil tanpa penjelasan tambahan.",
          "Menyatakan bahwa PBL adalah model terbaik karena hasilnya sesuai hipotesis.",
          "Membahas teori PBL secara panjang tanpa mengaitkannya dengan temuan penelitian.",
          "Menyatakan bahwa hasil dipengaruhi faktor di luar penelitian tanpa menyertakan bukti.",
          "Menjelaskan temuan dengan teori yang relevan (misalnya konstruktivisme, bahwa siswa membangun pengetahuan melalui pemecahan masalah kontekstual) dan membandingkannya dengan penelitian terdahulu yang sejalan maupun berbeda."
        ],
        kunci: 4, // E
        pembahasanBenar: "Esensi bagian Pembahasan adalah memberikan penjelasan mengapa dan bagaimana temuan tersebut terjadi menggunakan mekanisme teoretis yang relevan (misalnya tahapan PBL memfasilitasi konstruksi konsep lewat masalah autentik) serta mendialogkan temuan tersebut dengan hasil penelitian terdahulu baik yang mendukung maupun yang kontras.",
        alasanSalah: [
          "Sekadar menyalin ulang angka dari bagian Hasil ke dalam teks tidak memberikan nilai tambah analitis/interpretatif.",
          "Klaim mutlak sebagai 'model terbaik' berlebihan karena penelitian hanya membandingkan PBL terhadap pembelajaran konvensional pada konteks tertentu.",
          "Uraian teori yang berdiri sendiri seperti tinjauan pustaka Bab II tanpa dikaitkan dengan data empiris gagal menjelaskan temuan.",
          "Berspekulasi tentang faktor luar tanpa dukungan data observasi atau argumen metodologis yang jelas melemahkan keilmiahan laporan.",
          ""
        ]
      },
      {
        id: 45,
        topik: "CPMK 5 · Sub-CPMK 5.1 — Penyajian Hasil & Pembahasan (C5)",
        pertanyaan: `<p>Seorang peneliti menemukan bahwa <em>Project Based Learning</em> tidak berpengaruh signifikan terhadap hasil belajar Fisika, berbeda dengan sejumlah penelitian terdahulu yang melaporkan pengaruh signifikan. Sikap yang paling tepat dalam pembahasan adalah ....</p>`,
        opsi: [
          "Menganalisis secara objektif kemungkinan penyebab perbedaan (misalnya karakteristik sampel, durasi perlakuan, materi, dan instrumen) tanpa mengubah data.",
          "Mengubah data atau analisis agar hasilnya sejalan dengan penelitian terdahulu.",
          "Mengabaikan penelitian terdahulu karena hasilnya berbeda.",
          "Menyimpulkan bahwa penelitian terdahulu pasti salah.",
          "Menghapus hipotesis penelitian dari laporan."
        ],
        kunci: 0, // A
        pembahasanBenar: "Integritas ilmiah menuntut peneliti melaporkan hasil apa adanya secara jujur, kemudian dalam pembahasan menganalisis secara kritis dan objektif faktor-faktor metodologis maupun kontekstual yang mungkin menyebabkan perbedaan temuan (seperti singkatnya durasi proyek, kesiapan belajar mandiri sampel, kompleksitas materi, atau sensitivitas instrumen).",
        alasanSalah: [
          "",
          "Memanipulasi data atau analisis (fabrikasi/falsifikasi/p-hacking) merupakan pelanggaran berat terhadap etika akademik.",
          "Menyembunyikan referensi yang bertentangan (cherry-picking) menghilangkan objektivitas diskusi ilmiah.",
          "Perbedaan hasil empiris antarpenelitian sangat wajar terjadi akibat perbedaan konteks/sampel dan tidak berarti riset terdahulu salah.",
          "Menghapus atau mengubah hipotesis awal setelah melihat hasil akhir (HARKing) melanggar prinsip keterbukaan metodologi ilmiah."
        ]
      },
      {
        id: 46,
        topik: "CPMK 5 · Sub-CPMK 5.1 — Penyajian Hasil & Pembahasan (C5)",
        pertanyaan: `<p>Pada <em>Independent Samples t-Test</em> (<em>n</em> = 25 per kelompok), kelas eksperimen memiliki rata-rata 3,9 poin lebih tinggi daripada kelas kontrol, dengan <em>t</em>(48) = 1,872 dan <strong>Sig. (2-tailed) = 0,067</strong> (&alpha; = 0,05). Pernyataan pembahasan yang paling bertanggung jawab adalah ....</p>`,
        opsi: [
          "Model pembelajaran gagal total dan tidak memberi manfaat apa pun.",
          "Hasil signifikan karena Sig. 0,067 hanya sedikit di atas 0,05.",
          "H₀ gagal ditolak: tidak terdapat perbedaan signifikan secara statistik; selisih rata-rata dan ukuran efek tetap dapat dibahas, serta keterbatasan seperti ukuran sampel, tanpa mengklaim bukti adanya pengaruh.",
          "H₀ ditolak karena selisih rata-rata 3,9 poin positif.",
          "Taraf signifikansi dinaikkan menjadi 0,10 setelah melihat hasil agar hasilnya signifikan."
        ],
        kunci: 2, // C
        pembahasanBenar: "Karena Sig. = 0,067 > 0,05, keputusan yang sah adalah gagal menolak H₀ (belum cukup bukti statistik adanya pengaruh pada α = 0,05). Namun peneliti tetap dapat membahas arah selisih deskriptif (+3,9 poin), ukuran efek praktisnya, dan kemungkinan keterbatasan daya uji (statistical power) akibat ukuran sampel kecil (n = 25 per kelas) tanpa mengklaim pengaruh terbukti signifikan.",
        alasanSalah: [
          "Gagal menolak H₀ (absence of evidence) tidak sama dengan bukti kegagalan mutlak, terlebih rata-rata eksperimen tetap 3,9 poin lebih tinggi.",
          "Batas keputusan α = 0,05 harus diterapkan secara konsisten; p = 0,067 tetap dinyatakan tidak signifikan pada α = 0,05.",
          "",
          "Selisih positif pada sampel belum tentu bermakna di populasi jika p-value masih melampaui batas α = 0,05.",
          "Mengubah taraf signifikansi α setelah melihat p-value merupakan bentuk p-hacking yang tidak sah secara metodologis."
        ]
      },

      // ==================== CPMK 5 · Sub-CPMK 5.2 (Soal 47–50) ====================
      {
        id: 47,
        topik: "CPMK 5 · Sub-CPMK 5.2 — Kesimpulan, Implikasi & Saran (C4)",
        pertanyaan: `<p>Rumusan masalah penelitian: <em>“Apakah terdapat pengaruh model Problem Based Learning terhadap keterampilan berpikir kritis siswa pada materi Fluida Statis?”</em> Hasil <em>Independent Samples t-Test</em> (<em>n</em> = 30 per kelas): rata-rata kelas PBL 78,5 dan kelas konvensional 71,2; <em>t</em>(58) = 3,02; Sig. (2-tailed) = 0,004. Kesimpulan yang paling selaras dengan rumusan masalah adalah ....</p>`,
        opsi: [
          "Model PBL baik digunakan oleh guru Fisika dalam pembelajaran.",
          "Penelitian selanjutnya sebaiknya menggunakan sampel yang lebih banyak.",
          "Model PBL meningkatkan motivasi belajar siswa pada materi Fluida Statis.",
          "Terdapat pengaruh signifikan model PBL terhadap keterampilan berpikir kritis siswa pada materi Fluida Statis (p = 0,004 < 0,05); rata-rata kelas PBL (78,5) lebih tinggi daripada kelas konvensional (71,2).",
          "Data kedua kelas berdistribusi normal dan homogen."
        ],
        kunci: 3, // D
        pembahasanBenar: "Kesimpulan wajib menjawab rumusan masalah secara langsung, lugas, dan selaras dengan variabel yang diteliti beserta dukungan bukti empiris utamanya: terdapat pengaruh signifikan model PBL terhadap keterampilan berpikir kritis siswa pada materi Fluida Statis (p = 0,004 < 0,05), di mana rata-rata kelas PBL (78,5) mengungguli kelas konvensional (71,2).",
        alasanSalah: [
          "Pernyataan normatif bahwa PBL 'baik digunakan' lebih tepat ditempatkan pada bagian implikasi atau saran praktis, bukan jawaban langsung rumusan masalah.",
          "Pernyataan tersebut merupakan saran bagi peneliti selanjutnya, bukan kesimpulan penelitian.",
          "Menyimpulkan variabel 'motivasi belajar' melenceng dari rumusan masalah yang meneliti 'keterampilan berpikir kritis'.",
          "",
          "Normalitas dan homogenitas hanyalah hasil pengujian prasyarat analisis, bukan jawaban atas rumusan masalah penelitian."
        ]
      },
      {
        id: 48,
        topik: "CPMK 5 · Sub-CPMK 5.2 — Kesimpulan, Implikasi & Saran (C4)",
        pertanyaan: `<p>Penelitian membuktikan bahwa model <em>Problem Based Learning</em> berpengaruh signifikan terhadap keterampilan berpikir kritis siswa pada materi Fluida Statis. Pernyataan yang merupakan <strong>implikasi praktis</strong> penelitian ini adalah ....</p>`,
        opsi: [
          "Penelitian hanya dilakukan di satu sekolah selama empat pertemuan.",
          "Penelitian selanjutnya disarankan memperluas sampel pada beberapa sekolah.",
          "Terdapat pengaruh signifikan PBL terhadap keterampilan berpikir kritis (p < 0,05).",
          "Data berdistribusi normal sehingga uji parametrik dapat digunakan.",
          "Guru Fisika dapat menerapkan PBL dengan masalah kontekstual untuk melatih keterampilan berpikir kritis, dan sekolah perlu memfasilitasi pelatihan guru serta sumber belajar yang mendukung."
        ],
        kunci: 4, // E
        pembahasanBenar: "Implikasi praktis menjabarkan konsekuensi logis atau tindak lanjut nyata dari temuan penelitian bagi praktik pendidikan di lapangan—dalam hal ini penerapan PBL berbasis masalah kontekstual oleh guru Fisika serta dukungan fasilitas/pelatihan oleh pihak sekolah.",
        alasanSalah: [
          "Pernyataan ini merupakan keterbatasan penelitian (research limitation), bukan implikasi praktis.",
          "Pernyataan ini merupakan rekomendasi/saran metodologis untuk penelitian lanjutan.",
          "Pernyataan ini adalah kesimpulan hasil pengujian hipotesis.",
          "Pernyataan ini adalah hasil pengujian asumsi/prasyarat statistik."
        ]
      },
      {
        id: 49,
        topik: "CPMK 5 · Sub-CPMK 5.2 — Kesimpulan, Implikasi & Saran (C5)",
        pertanyaan: `<p>Penelitian dilakukan pada dua kelas di satu SMA selama empat pertemuan dan hanya mengukur keterampilan berpikir kritis melalui tes uraian. Saran untuk penelitian selanjutnya yang paling selaras dengan keterbatasan tersebut adalah ....</p>`,
        opsi: [
          "Mewajibkan semua guru menerapkan model tersebut pada seluruh materi Fisika.",
          "Melibatkan lebih banyak sekolah dengan karakteristik beragam, memperpanjang durasi perlakuan, dan menambah instrumen pengukuran lain seperti observasi atau angket.",
          "Mengganti variabel penelitian dengan variabel lain yang tidak berkaitan.",
          "Tidak perlu penelitian lanjutan karena hasil penelitian ini sudah signifikan.",
          "Mengurangi jumlah sampel agar analisis data lebih mudah."
        ],
        kunci: 1, // B
        pembahasanBenar: "Saran penelitian lanjutan yang bermutu diturunkan langsung dari keterbatasan penelitian: keterbatasan lokasi (satu SMA) dijawab dengan melibatkan sekolah beragam; durasi singkat (empat pertemuan) dijawab dengan memperpanjang perlakuan; serta instrumen tunggal (tes uraian) dilengkapi dengan triangulasi instrumen seperti lembar observasi atau angket.",
        alasanSalah: [
          "Mewajibkan seluruh guru pada semua materi merupakan generalisasi berlebihan dari studi terbatas di satu sekolah pada satu materi.",
          "",
          "Saran penelitian lanjutan seharusnya memperdalam atau mengatasi keterbatasan studi saat ini, bukan mengganti topik secara acak.",
          "Ilmu pengetahuan bersifat kumulatif dan memerlukan replikasi lintas konteks untuk menguji validitas eksternal temuan.",
          "Mengurangi ukuran sampel justru menurunkan daya uji statistik (statistical power) dan mempersempit keterwakilan data."
        ]
      },
      {
        id: 50,
        topik: "CPMK 5 · Sub-CPMK 5.2 — Kesimpulan, Implikasi & Saran (C5)",
        pertanyaan: `<p>Penelitian pada 60 siswa di satu SMA menunjukkan bahwa kelas yang memakai <em>Problem Based Learning</em> memiliki keterampilan berpikir kritis signifikan lebih tinggi daripada kelas konvensional pada materi Fluida Statis (<em>p</em> = 0,004). Kesimpulan yang paling logis dan bertanggung jawab adalah ....</p>`,
        opsi: [
          "PBL terbukti sebagai model terbaik untuk semua materi Fisika di seluruh Indonesia.",
          "PBL pasti meningkatkan keterampilan berpikir kritis setiap siswa.",
          "Pada sampel penelitian ini, siswa yang belajar dengan PBL memiliki keterampilan berpikir kritis signifikan lebih tinggi daripada model konvensional pada materi Fluida Statis; generalisasi ke populasi atau konteks lain perlu kehati-hatian.",
          "Karena p = 0,004, kemungkinan hipotesis nol benar hanya 0,4%.",
          "PBL tidak perlu dibandingkan lagi dengan model pembelajaran lain."
        ],
        kunci: 2, // C
        pembahasanBenar: "Kesimpulan ilmiah yang bertanggung jawab membatasi klaim sesuai ruang lingkup data empirisnya (60 siswa di satu SMA pada materi Fluida Statis, dibandingkan terhadap model konvensional) serta menyadari batas validitas eksternal sehingga generalisasi ke populasi yang lebih luas memerlukan kehati-hatian.",
        alasanSalah: [
          "Overgeneralisasi: studi hanya dilakukan di satu SMA pada satu materi dan hanya dibandingkan dengan model konvensional.",
          "Uji-t membandingkan rata-rata kelompok (agregat), sehingga tidak menjamin kepastian peningkatan pada setiap individu siswa tanpa terkecuali.",
          "",
          "Miskonsepsi p-value: p = 0,004 adalah peluang memperoleh data seekstrem ini DENGAN ASUMSI H₀ benar, bukan peluang bahwa H₀ itu sendiri benar.",
          "Perbandingan dengan model inovatif lain (misalnya PjBL atau Inkuiri) tetap relevan untuk menguji efektivitas komparatif."
        ]
      }
    ]
  },

  v_febri1: {
    nama: "V.Febri1",
    deskripsi: "UAS Metodologi Penelitian & Statistik Pendidikan Fisika (50 Butir + Kunci & Pembahasan)",
    soal: [
      // ==================== Statistik Deskriptif (Soal 1–6) ====================
      {
        id: 1,
        topik: "Statistik Deskriptif — Ukuran Pemusatan (Mean)",
        pertanyaan: `<p>Dalam sebuah praktikum ayunan matematis, seorang mahasiswa mencatat waktu 10 ayunan dari 6 kali pengulangan pengukuran sebagai berikut (dalam detik): <strong>14,2; 14,5; 14,0; 14,3; 14,6; dan 14,2</strong>. Nilai rata-rata (mean) waktu ayunan dari data tunggal tersebut adalah ....</p>`,
        opsi: [
          "14,20 detik",
          "14,25 detik",
          "14,30 detik",
          "14,35 detik",
          "14,40 detik"
        ],
        kunci: 2, // C
        pembahasanBenar: "Mean data tunggal dihitung dengan menjumlahkan seluruh data dibagi banyaknya data: (14,2 + 14,5 + 14,0 + 14,3 + 14,6 + 14,2) / 6 = 85,8 / 6 = 14,30 detik.",
        alasanSalah: [
          "14,20 detik adalah nilai modus (muncul dua kali), bukan hasil rata-rata keenam pengukuran.",
          "14,25 detik adalah nilai tengah (median) dari urutan 14,0; 14,2; 14,2; 14,3; 14,5; 14,6, bukan nilai mean.",
          "",
          "14,35 detik diperoleh jika terjadi kekeliruan penjumlahan total menjadi 86,1 detik.",
          "14,40 detik terlalu tinggi dibanding hasil pembagian 85,8 / 6 = 14,30 detik."
        ]
      },
      {
        id: 2,
        topik: "Statistik Deskriptif — Ukuran Pemusatan (Modus)",
        pertanyaan: `<p>Nilai kuis konsep Hukum Newton pada 12 siswa kelas XI MIPA adalah sebagai berikut: <strong>75, 80, 70, 85, 80, 90, 75, 80, 65, 85, 80, 70</strong>. Modus dari sebaran nilai kuis fisika tersebut adalah ....</p>`,
        opsi: [
          "70",
          "75",
          "80",
          "85",
          "90"
        ],
        kunci: 2, // C
        pembahasanBenar: "Modus adalah nilai yang paling sering muncul. Pada data tersebut, nilai 80 muncul sebanyak 4 kali (frekuensi tertinggi dibanding nilai lainnya: 70 muncul 2 kali, 75 muncul 2 kali, 85 muncul 2 kali, serta 65 dan 90 masing-masing 1 kali).",
        alasanSalah: [
          "Nilai 70 hanya muncul sebanyak 2 kali, lebih sedikit dibanding nilai 80 yang muncul 4 kali.",
          "Nilai 75 hanya muncul sebanyak 2 kali sehingga bukan frekuensi tertinggi.",
          "",
          "Nilai 85 hanya muncul sebanyak 2 kali pada sebaran data tersebut.",
          "Nilai 90 adalah nilai maksimum dan hanya muncul 1 kali."
        ]
      },
      {
        id: 3,
        topik: "Statistik Deskriptif — Ukuran Pemusatan (Median)",
        pertanyaan: `<p>Hasil tes diagnostik pemahaman konsep fluida statis dari 9 peserta didik diperoleh skor: <strong>68, 84, 72, 90, 76, 64, 80, 78, 88</strong>. Nilai tengah (median) dari skor tes diagnostik tersebut adalah ....</p>`,
        opsi: [
          "76",
          "78",
          "80",
          "82",
          "84"
        ],
        kunci: 1, // B
        pembahasanBenar: "Data diurutkan terlebih dahulu dari terkecil ke terbesar: 64, 68, 72, 76, [78], 80, 84, 88, 90. Karena n = 9 (ganjil), median berada pada data ke-(9 + 1)/2 = data ke-5, yaitu 78.",
        alasanSalah: [
          "76 adalah data ke-4 setelah diurutkan (atau tertukar dengan data ke-5 sebelum diurutkan secara benar).",
          "",
          "80 adalah data ke-6 setelah data diurutkan dari terkecil ke terbesar.",
          "82 tidak terdapat pada posisi tengah data ganjil n = 9 tersebut.",
          "84 adalah data ke-7 setelah diurutkan, bukan nilai tengah."
        ]
      },
      {
        id: 4,
        topik: "Statistik Deskriptif — Ukuran Penyebaran (Standar Deviasi)",
        pertanyaan: `<p>Dua kelas eksperimen fisika (Kelas A dan Kelas B) memiliki nilai rata-rata post-test literasi sains yang identik, yaitu 78,5. Namun, standar deviasi Kelas A sebesar 3,2 sedangkan Kelas B sebesar 11,4. Interpretasi yang paling tepat tanpa perlu menghitung ulang data mentahnya adalah ....</p>`,
        opsi: [
          "Siswa di Kelas B memiliki kemampuan yang jauh lebih merata dibandingkan Kelas A",
          "Nilai tertinggi pasti berada di Kelas A karena standar deviasinya kecil",
          "Sebaran skor siswa di Kelas A lebih homogen dan mengumpul di sekitar rata-rata dibanding Kelas B",
          "Kelas B mengalami peningkatan hasil belajar yang lebih signifikan daripada Kelas A",
          "Rata-rata Kelas B tidak valid karena standar deviasinya melebihi angka 10"
        ],
        kunci: 2, // C
        pembahasanBenar: "Standar deviasi (simpangan baku) mengukur tingkat penyebaran data terhadap nilai rata-ratanya. Semakin kecil standar deviasi (Kelas A = 3,2 < Kelas B = 11,4), semakin homogen (seragam) data tersebut mengumpul di sekitar mean.",
        alasanSalah: [
          "Terbalik: standar deviasi Kelas B (11,4) jauh lebih besar sehingga kemampuan siswanya justru lebih beragam/heterogen.",
          "Standar deviasi yang besar di Kelas B justru memungkinkan rentang skor ekstrem (termasuk nilai tertinggi) berada di Kelas B.",
          "",
          "Peningkatan hasil belajar tidak dapat disimpulkan hanya dari standar deviasi post-test, terlebih rata-rata post-test kedua kelas identik (78,5).",
          "Besarnya standar deviasi di atas 10 sama sekali tidak membatalkan kevalidan perhitungan nilai rata-rata."
        ]
      },
      {
        id: 5,
        topik: "Statistik Deskriptif — Visualisasi Distribusi Frekuensi",
        pertanyaan: `<p>Seorang peneliti pendidikan fisika ingin menyajikan distribusi frekuensi skor kemampuan pemecahan masalah fisika (data kontinu yang dikelompokkan dalam interval kelas 41–50, 51–60, hingga 91–100) dari 120 siswa agar tampak bentuk kurva sebarannya. Jenis grafik yang paling tepat digunakan adalah ....</p>`,
        opsi: [
          "Diagram Lingkaran (Pie Chart)",
          "Histogram",
          "Diagram Pencar (Scatter Plot)",
          "Diagram Batang Terpisah (Bar Chart)",
          "Peta Kontur"
        ],
        kunci: 1, // B
        pembahasanBenar: "Histogram adalah grafik batang berimpit yang paling tepat untuk menampilkan distribusi frekuensi data kuantitatif kontinu yang telah dikelompokkan ke dalam interval kelas sehingga bentuk sebaran/kurvanya terlihat jelas.",
        alasanSalah: [
          "Diagram lingkaran (pie chart) digunakan untuk proporsi/persentase data kategorik, bukan bentuk kurva distribusi interval kontinu.",
          "",
          "Diagram pencar (scatter plot) digunakan untuk melihat pola hubungan antara dua variabel numerik (X dan Y).",
          "Diagram batang terpisah (bar chart) digunakan untuk data kategorik/diskrit, sedangkan interval kelas kontinu memakai batang berimpit (histogram).",
          "Peta kontur digunakan untuk memvisualisasikan permukaan tiga dimensi pada bidang dua dimensi, bukan distribusi frekuensi satu variabel."
        ]
      },
      {
        id: 6,
        topik: "Statistik Deskriptif — Visualisasi Boxplot",
        pertanyaan: `<p>Dalam menganalisis skor pre-test dan post-test pemahaman konsep termodinamika menggunakan software statistik, peneliti menampilkan grafik Boxplot (diagram kotak-garis). Kegunaan utama dari visualisasi Boxplot adalah ....</p>`,
        opsi: [
          "Menguji signifikansi perbedaan rata-rata antara dua kelompok sampel",
          "Menunjukkan tren perubahan variabel terhadap waktu secara berkesinambungan",
          "Menampilkan ringkasan lima angka (minimum, Q1, median, Q3, maksimum) serta mendeteksi pencilan (outlier)",
          "Menghitung koefisien korelasi linier antara motivasi belajar dan hasil belajar fisika",
          "Menentukan jumlah sampel minimal dalam penelitian eksperimen semu"
        ],
        kunci: 2, // C
        pembahasanBenar: "Boxplot berfungsi untuk menggambarkan sebaran data melalui lima ukuran ringkasan (nilai minimum, kuartil 1, median/kuartil 2, kuartil 3, nilai maksimum) sekaligus mengidentifikasi keberadaan pencilan (outlier).",
        alasanSalah: [
          "Boxplot adalah visualisasi statistik deskriptif berbasis kuartil, bukan uji hipotesis inferensial untuk signifikansi rata-rata.",
          "Tren perubahan berkesinambungan terhadap waktu lebih tepat disajikan menggunakan grafik garis (line chart / time series).",
          "",
          "Koefisien korelasi linier divisualisasikan dengan scatter plot dan dihitung melalui analisis korelasi Pearson, bukan boxplot.",
          "Penentuan ukuran sampel minimal dilakukan melalui analisis daya uji (power analysis) atau rumus sampling, bukan dari boxplot."
        ]
      },

      // ==================== Uji Prasyarat: Normalitas (Soal 7–12) ====================
      {
        id: 7,
        topik: "Uji Prasyarat — Uji Normalitas Shapiro-Wilk",
        pertanyaan: `<p>Perhatikan ringkasan luaran uji normalitas Shapiro-Wilk pada skor N-Gain kelas eksperimen fisika berikut: <strong>Statistic = 0,958; df = 28; Sig. = 0,312</strong>. Dengan menggunakan taraf signifikansi &alpha; = 0,05, kesimpulan yang tepat adalah ....</p>`,
        opsi: [
          "Data tidak berdistribusi normal karena nilai Sig. > 0,05",
          "Data berdistribusi normal karena nilai Sig. (0,312) > 0,05",
          "Data tidak berdistribusi normal karena nilai Statistic mendekati 1",
          "Jumlah sampel terlalu kecil sehingga uji Shapiro-Wilk tidak dapat disimpulkan",
          "Hipotesis nol ditolak karena nilai signifikansi lebih besar dari taraf nyata"
        ],
        kunci: 1, // B
        pembahasanBenar: "Pada uji normalitas Shapiro-Wilk, H₀ menyatakan data berdistribusi normal. Karena nilai Sig. (p-value) = 0,312 > 0,05, maka H₀ diterima, artinya data berdistribusi normal.",
        alasanSalah: [
          "Kriteria keputusan terbalik: nilai Sig. > 0,05 pada uji normalitas berarti data berdistribusi normal, bukan tidak normal.",
          "",
          "Nilai statistik Shapiro-Wilk (W) yang semakin mendekati 1 justru menandakan kesesuaian yang tinggi dengan distribusi normal.",
          "Uji Shapiro-Wilk justru sangat tepat dan direkomendasikan untuk ukuran sampel kecil seperti df = 28 (< 50).",
          "Apabila nilai signifikansi lebih besar dari taraf nyata α (0,312 > 0,05), maka hipotesis nol (H₀) diterima/gagal ditolak, bukan ditolak."
        ]
      },
      {
        id: 8,
        topik: "Uji Prasyarat — Interpretasi Uji Normalitas",
        pertanyaan: `<p>Pada tabel output uji normalitas Shapiro-Wilk untuk data keterampilan proses sains siswa diperoleh nilai <strong>df = 25</strong> dan <strong>Sig. = 0,014</strong>. Apabila peneliti menetapkan taraf signifikansi &alpha; = 0,05, keputusan pembacaan data yang benar adalah ....</p>`,
        opsi: [
          "Sig. (0,014) < 0,05, maka H0 ditolak sehingga data dinyatakan tidak berdistribusi normal",
          "Sig. (0,014) < 0,05, maka H0 diterima sehingga data berdistribusi normal",
          "Nilai 0,014 menunjukkan galat pengukuran praktikum sebesar 1,4%",
          "Data tetap normal asalkan nilai df lebih kecil dari 30",
          "Harus mengganti taraf signifikansi menjadi α = 0,01 agar data menjadi normal"
        ],
        kunci: 0, // A
        pembahasanBenar: "Jika nilai signifikansi (p-value) kurang dari α = 0,05 (0,014 < 0,05), maka H₀ ditolak dan H₁ diterima, yang berarti sebaran data menyimpang secara signifikan dari distribusi normal (data tidak berdistribusi normal).",
        alasanSalah: [
          "",
          "Nilai Sig. < 0,05 membuat H₀ ditolak (data tidak normal), bukan H₀ diterima.",
          "Angka Sig. = 0,014 adalah p-value pengujian hipotesis normalitas, bukan persentase galat alat praktikum.",
          "Ukuran df < 30 tidak menjadikan data otomatis normal ketika hasil uji Shapiro-Wilk sudah menunjukkan Sig. < 0,05.",
          "Mengubah taraf α setelah melihat hasil uji untuk memaksakan hasil normal merupakan praktik p-hacking yang menyalahi etika metodologi."
        ]
      },
      {
        id: 9,
        topik: "Uji Prasyarat — Tujuan Uji Kolmogorov-Smirnov & Shapiro-Wilk",
        pertanyaan: `<p>Dalam analisis data kuantitatif penelitian pendidikan fisika, pengujian statistik menggunakan metode Kolmogorov-Smirnov maupun Shapiro-Wilk memiliki tujuan utama untuk ....</p>`,
        opsi: [
          "Mengetahui kesamaan varians antara kelompok kontrol dan kelompok eksperimen",
          "Menguji apakah hubungan antara dua variabel fisika bersifat linier atau kuadratik",
          "Memeriksa apakah data sampel berasal dari populasi yang berdistribusi normal",
          "Mengukur besarnya pengaruh model pembelajaran terhadap hasil belajar siswa",
          "Membandingkan median dua kelompok data yang tidak berpasangan"
        ],
        kunci: 2, // C
        pembahasanBenar: "Baik uji Kolmogorov-Smirnov maupun Shapiro-Wilk merupakan uji prasyarat analisis (goodness of fit) yang bertujuan memeriksa kenormalan distribusi data sampel.",
        alasanSalah: [
          "Kesamaan varians antarkelompok diuji menggunakan uji homogenitas seperti Uji Levene atau Uji Bartlett.",
          "Kelinieran hubungan dua variabel diuji menggunakan uji linieritas (Test for Linearity / Deviation from Linearity).",
          "",
          "Besarnya pengaruh perlakuan diukur menggunakan uji hipotesis (uji-t/ANOVA) beserta ukuran efek (effect size), bukan uji normalitas.",
          "Perbandingan dua kelompok independen non-parametrik dilakukan menggunakan Uji Mann-Whitney U, bukan K-S satu sampel atau Shapiro-Wilk."
        ]
      },
      {
        id: 10,
        topik: "Uji Prasyarat — Urgensi Asumsi Normalitas",
        pertanyaan: `<p>Mengapa pemenuhan asumsi normalitas menjadi krusial sebelum peneliti memutuskan menggunakan uji-t atau ANOVA dalam penelitian eksperimen pendidikan fisika?</p>`,
        opsi: [
          "Karena uji parametrik mengasumsikan parameter populasi (mean dan varians) dapat merepresentasikan sebaran data secara akurat",
          "Karena data yang tidak normal tidak dapat dihitung nilai rata-rata dan persentasenya",
          "Karena instrumen tes fisika hanya valid jika skornya membentuk kurva lonceng sempurna",
          "Karena penelitian eksperimen wajib menggunakan sampel lebih dari 100 siswa",
          "Karena uji non-parametrik tidak diakui dalam publikasi jurnal pendidikan fisika"
        ],
        kunci: 0, // A
        pembahasanBenar: "Uji statistik parametrik (seperti uji-t dan ANOVA) dibangun di atas asumsi distribusi normal sehingga parameter mean dan varians/standar deviasi menjadi ukuran pemusatan dan penyebaran yang akurat serta distribusi sampling statistik ujinya valid.",
        alasanSalah: [
          "",
          "Data yang tidak normal tetap bisa dihitung rata-ratanya secara aritmetis, hanya saja mean menjadi kurang representatif dibanding median.",
          "Validitas instrumen ditentukan oleh ketepatan mengukur konstruk/materi, bukan semata-mata bentuk skor yang harus lonceng sempurna.",
          "Penelitian eksperimen kelas fisika lazim melibatkan ukuran sampel sekitar 20–40 siswa per kelas, tidak wajib > 100 siswa.",
          "Uji non-parametrik (seperti Mann-Whitney atau Kruskal-Wallis) sepenuhnya sah dan diakui secara ilmiah ketika asumsi parametrik tidak terpenuhi."
        ]
      },
      {
        id: 11,
        topik: "Uji Prasyarat — Pemilihan Uji Normalitas Sampel Kecil",
        pertanyaan: `<p>Seorang mahasiswa menyusun skripsi dengan melibatkan <strong>24 siswa</strong> pada kelas eksperimen dan <strong>22 siswa</strong> pada kelas kontrol. Untuk menguji normalitas data masing-masing kelompok, teknik uji normalitas yang paling direkomendasikan karena memiliki kekuatan uji (<em>statistical power</em>) lebih tinggi pada sampel kecil (<em>n</em> &lt; 50) adalah ....</p>`,
        opsi: [
          "Uji Levene",
          "Uji Shapiro-Wilk",
          "Uji Durbin-Watson",
          "Uji Bartlett",
          "Uji Spearman Rank"
        ],
        kunci: 1, // B
        pembahasanBenar: "Uji Shapiro-Wilk dirancang khusus dan memiliki kekuatan uji (statistical power) paling tinggi untuk mendeteksi ketidaknormalan pada ukuran sampel kecil hingga menengah (umumnya n < 50).",
        alasanSalah: [
          "Uji Levene digunakan untuk menguji homogenitas varians antarkelompok, bukan uji normalitas.",
          "",
          "Uji Durbin-Watson digunakan untuk mendeteksi autokorelasi residual pada analisis regresi deret waktu.",
          "Uji Bartlett adalah uji homogenitas varians, bukan uji normalitas.",
          "Uji Spearman Rank adalah teknik korelasi non-parametrik untuk dua variabel."
        ]
      },
      {
        id: 12,
        topik: "Uji Prasyarat — Kaidah Keputusan Uji Normalitas",
        pertanyaan: `
          <p>Perhatikan pernyataan berikut terkait pengambilan keputusan uji normalitas pada taraf kepercayaan 95% (&alpha; = 0,05):</p>
          <p>
            (1) Jika nilai p-value &gt; 0,05, maka data berdistribusi normal.<br/>
            (2) Jika nilai p-value &lt; 0,05, maka data berdistribusi normal.<br/>
            (3) Jika nilai p-value &le; 0,05, maka data tidak berdistribusi normal.<br/>
            (4) Jika nilai p-value &ge; 0,05, maka hipotesis nol (H0) ditolak.
          </p>
          <p>Pernyataan yang benar ditunjukkan oleh nomor ....</p>
        `,
        opsi: [
          "(1) dan (2)",
          "(1) dan (3)",
          "(2) dan (3)",
          "(2) dan (4)",
          "(3) dan (4)"
        ],
        kunci: 1, // B
        pembahasanBenar: "Pada uji normalitas, H₀ berbunyi 'data berdistribusi normal'. Jika p-value > 0,05 maka H₀ diterima sehingga data berdistribusi normal (pernyataan 1 benar); sebaliknya jika p-value ≤ 0,05 maka H₀ ditolak sehingga data tidak berdistribusi normal (pernyataan 3 benar).",
        alasanSalah: [
          "Pernyataan (2) salah karena p-value < 0,05 berarti H₀ ditolak (data tidak normal).",
          "",
          "Pernyataan (2) salah karena bertentangan langsung dengan pernyataan (3).",
          "Baik pernyataan (2) maupun (4) salah; saat p-value ≥ 0,05 seharusnya H₀ diterima, bukan ditolak.",
          "Pernyataan (4) salah karena p-value ≥ 0,05 menghasilkan keputusan gagal menolak/menerima H₀."
        ]
      },

      // ==================== Uji Prasyarat: Homogenitas & Linieritas (Soal 13–17) ====================
      {
        id: 13,
        topik: "Uji Prasyarat — Uji Homogenitas Levene",
        pertanyaan: `<p>Hasil luaran <em>Levene's Test of Equality of Error Variances</em> untuk skor post-test penguasaan konsep optika geometri antara kelas eksperimen dan kelas kontrol menunjukkan nilai <strong>F = 1,428</strong> dengan <strong>Sig. = 0,237</strong>. Berdasarkan hasil tersebut dapat disimpulkan bahwa ....</p>`,
        opsi: [
          "Varians kedua kelompok tidak homogen karena Sig. > 0,05",
          "Varians kedua kelompok homogen karena Sig. (0,237) > 0,05",
          "Terdapat perbedaan rata-rata hasil belajar optika yang signifikan antar kelompok",
          "Data kedua kelompok berdistribusi normal pada taraf α = 0,05",
          "Uji-t tidak dapat dilanjutkan karena nilai F lebih besar dari 1"
        ],
        kunci: 1, // B
        pembahasanBenar: "Pada uji homogenitas Levene, H₀ menyatakan varians antarkelompok adalah sama (homogen). Karena nilai Sig. = 0,237 > 0,05, maka H₀ diterima sehingga varians kedua kelompok dinyatakan homogen.",
        alasanSalah: [
          "Kriteria keputusan terbalik: nilai Sig. > 0,05 menunjukkan varians homogen, bukan tidak homogen.",
          "",
          "Levene's Test hanya menguji kesamaan varians (keragaman), bukan perbedaan rata-rata hasil belajar.",
          "Kenormalan distribusi diuji melalui Shapiro-Wilk atau Kolmogorov-Smirnov, bukan Levene's Test.",
          "Nilai F = 1,428 dengan Sig. 0,237 > 0,05 tidak signifikan menolak homogenitas, sehingga uji-t sangat layak dilanjutkan."
        ]
      },
      {
        id: 14,
        topik: "Uji Prasyarat — Pembacaan Baris Equal Variances Assumed",
        pertanyaan: `<p>Dalam output <em>Independent Samples Test</em> di SPSS, baris <strong>'Equal variances assumed'</strong> digunakan sebagai dasar pengambilan keputusan uji-t apabila hasil <em>Levene's Test for Equality of Variances</em> menunjukkan ....</p>`,
        opsi: [
          "Nilai Sig. lebih kecil dari 0,05",
          "Nilai Sig. lebih besar dari 0,05",
          "Nilai t hitung lebih besar dari t tabel",
          "Nilai Mean Difference bernilai positif",
          "Nilai derajat kebebasan (df) bernilai genap"
        ],
        kunci: 1, // B
        pembahasanBenar: "Baris 'Equal variances assumed' (asumsi varians sama/homogen) dipilih apabila nilai signifikansi pada Levene's Test > 0,05. Sebaliknya jika Sig. ≤ 0,05 (varians tidak homogen), digunakan baris 'Equal variances not assumed' (koreksi Welch).",
        alasanSalah: [
          "Jika Sig. Levene < 0,05 berarti varians tidak homogen, sehingga harus membaca baris 'Equal variances not assumed'.",
          "",
          "Perbandingan t hitung dengan t tabel dipakai untuk keputusan uji hipotesis perbedaan rata-rata, bukan memilih baris asumsi varians.",
          "Tanda positif/negatif Mean Difference hanya menunjukkan arah selisih rata-rata kelompok pertama terhadap kelompok kedua.",
          "Genap atau ganjilnya df bergantung pada jumlah subjek sampel, bukan syarat homogenitas varians."
        ]
      },
      {
        id: 15,
        topik: "Uji Prasyarat — Uji Linieritas (Deviation from Linearity)",
        pertanyaan: `<p>Seorang peneliti menguji hubungan antara minat belajar fisika (X) dengan prestasi belajar fisika (Y). Hasil tabel ANOVA output uji linieritas menunjukkan baris <strong>'Deviation from Linearity'</strong> memiliki nilai <strong>F = 0,895</strong> dengan <strong>Sig. = 0,564</strong>. Pada &alpha; = 0,05, kesimpulan yang tepat adalah ....</p>`,
        opsi: [
          "Tidak terdapat hubungan yang linier antara X dan Y karena Sig. > 0,05",
          "Terdapat hubungan yang linier secara signifikan antara X dan Y karena nilai Sig. Deviation from Linearity (0,564) > 0,05",
          "Hubungan antara X dan Y berbentuk kurva eksponensial",
          "Korelasi antara minat dan prestasi belajar sangat lemah",
          "Data harus ditransformasi ke bentuk logaritma terlebih dahulu"
        ],
        kunci: 1, // B
        pembahasanBenar: "Dalam uji linieritas di SPSS, syarat hubungan dikatakan linier adalah apabila nilai Sig. pada baris 'Deviation from Linearity' > 0,05, yang berarti penyimpangan data dari model garis lurus tidak signifikan.",
        alasanSalah: [
          "Terbalik: pada baris Deviation from Linearity, Sig. > 0,05 justru membuktikan penyimpangan dari garis lurus tidak bermakna (hubungan linier).",
          "",
          "Jika hubungan berbentuk eksponensial melengkung tajam, maka Deviation from Linearity akan signifikan (Sig. < 0,05).",
          "Uji Deviation from Linearity hanya menguji bentuk kelurusan pola hubungan, belum menyatakan lemah-kuatnya koefisien korelasi r.",
          "Karena asumsi linieritas sudah terpenuhi (Sig. 0,564 > 0,05), transformasi logaritma tidak diperlukan."
        ]
      },
      {
        id: 16,
        topik: "Uji Prasyarat — Fungsi Uji Linieritas Regresi",
        pertanyaan: `<p>Uji linieritas dalam analisis regresi sederhana pada penelitian pendidikan fisika berfungsi sebagai uji prasyarat untuk memastikan bahwa ....</p>`,
        opsi: [
          "Variabel bebas dan variabel terikat memiliki satuan pengukuran yang identik",
          "Perubahan pada variabel prediktor (X) diikuti oleh perubahan variabel kriterium (Y) secara proporsional membentuk garis lurus",
          "Tidak terjadi multikolinearitas antar indikator soal tes fisika",
          "Nilai residu penelitian memiliki rata-rata sama dengan satu",
          "Sampel diambil menggunakan teknik cluster random sampling"
        ],
        kunci: 1, // B
        pembahasanBenar: "Uji linieritas memastikan bahwa pola hubungan antara variabel bebas/prediktor (X) dan variabel terikat/kriterium (Y) mengikuti model garis lurus (linier) sehingga layak dimodelkan dengan persamaan regresi linier sederhana.",
        alasanSalah: [
          "Regresi linier tidak mensyaratkan satuan X dan Y identik (misalnya X dalam jam belajar dan Y dalam skor nilai fisika).",
          "",
          "Multikolinearitas hanya diuji pada regresi berganda yang memiliki dua atau lebih variabel bebas.",
          "Dalam asumsi regresi klasik, nilai harapan rata-rata residual adalah nol (0), bukan satu.",
          "Teknik pengambilan sampel berkaitan dengan desain sampling, bukan fungsi matematis dari uji linieritas."
        ]
      },
      {
        id: 17,
        topik: "Uji Prasyarat — Fungsi Utama Uji Homogenitas",
        pertanyaan: `<p>Fungsi utama dilakukannya uji homogenitas varians sebelum membandingkan skor hasil belajar fisika antar kelas adalah untuk ....</p>`,
        opsi: [
          "Membuktikan bahwa kemampuan awal siswa sebelum perlakuan sudah sama persis",
          "Memastikan bahwa perbedaan yang ditemukan pada uji komparatif benar-benar berasal dari perbedaan rata-rata antar kelompok, bukan akibat ketimpangan keragaman varians",
          "Mengukur tingkat validitas butir soal pilihan ganda fisika",
          "Mengetahui apakah data pre-test berkorelasi dengan data post-test",
          "Menghilangkan data pencilan (outlier) secara otomatis dari sampel"
        ],
        kunci: 1, // B
        pembahasanBenar: "Uji homogenitas memastikan bahwa kelompok-kelompok yang dibandingkan memiliki tingkat keragaman (varians) yang setara, sehingga estimasi galat baku gabungan valid dan kesimpulan perbedaan rata-rata menjadi adil serta tidak bias.",
        alasanSalah: [
          "Kesetaraan rata-rata kemampuan awal diuji melalui uji beda rata-rata pre-test, bukan uji homogenitas varians semata.",
          "",
          "Validitas butir soal diuji menggunakan korelasi skor butir-total atau analisis faktor/Rasch, bukan uji homogenitas varians kelas.",
          "Hubungan pre-test dan post-test diuji menggunakan analisis korelasi, bukan uji homogenitas.",
          "Uji homogenitas hanya mengevaluasi kesamaan varians dan tidak menghapus data outlier secara otomatis."
        ]
      },

      // ==================== Uji Komparatif: Uji-t & ANOVA (Soal 18–25) ====================
      {
        id: 18,
        topik: "Uji Komparatif — Independent Sample t-Test",
        pertanyaan: `<p>Peneliti membandingkan keterampilan berpikir kritis siswa antara Kelas XI-1 yang diajar menggunakan model <em>Problem Based Learning</em> (<em>n</em> = 32) dan Kelas XI-2 yang diajar menggunakan model <em>Direct Instruction</em> (<em>n</em> = 30). Kedua kelompok berasal dari subjek yang berbeda dan data berdistribusi normal serta homogen. Teknik uji hipotesis yang tepat adalah ....</p>`,
        opsi: [
          "Paired Sample t-Test",
          "One Sample t-Test",
          "Independent Sample t-Test",
          "One-Way ANOVA",
          "Chi-Square Test"
        ],
        kunci: 2, // C
        pembahasanBenar: "Independent Sample t-Test digunakan untuk menguji perbedaan rata-rata dua kelompok sampel yang tidak saling berpasangan (subjek berbeda antara Kelas XI-1 dan XI-2) dengan asumsi normalitas dan homogenitas terpenuhi.",
        alasanSalah: [
          "Paired Sample t-Test hanya untuk dua pengukuran berpasangan pada subjek yang sama.",
          "One Sample t-Test hanya membandingkan rata-rata satu kelompok terhadap suatu nilai patokan/konstanta.",
          "",
          "One-Way ANOVA digunakan untuk membandingkan tiga kelompok atau lebih, meski untuk 2 kelompok setara F = t² namun uji baku 2 kelompok adalah Independent Sample t-Test.",
          "Chi-Square Test digunakan untuk data kategorik (frekuensi kontingensi), bukan membandingkan rata-rata skor interval/rasio."
        ]
      },
      {
        id: 19,
        topik: "Uji Komparatif — Paired Sample t-Test",
        pertanyaan: `<p>Untuk mengetahui efektivitas penggunaan simulasi PhET pada materi Listrik Dinamis, seorang guru fisika mengukur skor pemahaman konsep siswa satu kelas sebelum perlakuan (pre-test) dan sesudah perlakuan (post-test). Jika data selisih berdistribusi normal, uji statistik yang tepat adalah ....</p>`,
        opsi: [
          "Independent Sample t-Test",
          "Paired Sample t-Test",
          "One Sample t-Test",
          "Two-Way ANOVA",
          "Regresi Linier Berganda"
        ],
        kunci: 1, // B
        pembahasanBenar: "Paired Sample t-Test (uji-t berpasangan/dependen) digunakan untuk membandingkan dua rata-rata pengukuran dari kelompok subjek yang sama pada dua kondisi/waktu berbeda (pre-test dan post-test dalam satu kelas).",
        alasanSalah: [
          "Independent Sample t-Test keliru karena skor pre-test dan post-test berasal dari siswa yang sama (saling berpasangan).",
          "",
          "One Sample t-Test hanya membandingkan satu set skor terhadap satu nilai acuan tunggal.",
          "Two-Way ANOVA digunakan untuk menguji pengaruh dua faktor variabel bebas kategorik beserta interaksinya.",
          "Regresi Linier Berganda digunakan untuk memprediksi satu variabel terikat dari dua atau lebih variabel bebas kontinu."
        ]
      },
      {
        id: 20,
        topik: "Uji Komparatif — One Sample t-Test",
        pertanyaan: `<p>Kriteria Ketuntasan Minimal (KKM) mata pelajaran Fisika di SMA Negeri 1 ditetapkan sebesar <strong>75</strong>. Seorang peneliti menguji apakah rata-rata nilai post-test fisika di kelas eksperimen (<em>n</em> = 35, rata-rata = 81,4) secara signifikan melampaui nilai KKM 75 tersebut. Jenis uji statistik yang digunakan adalah ....</p>`,
        opsi: [
          "One Sample t-Test",
          "Independent Sample t-Test",
          "Paired Sample t-Test",
          "One-Way ANOVA",
          "Uji Korelasi Pearson"
        ],
        kunci: 0, // A
        pembahasanBenar: "One Sample t-Test digunakan untuk membandingkan nilai rata-rata dari satu kelompok sampel tunggal terhadap suatu nilai konstanta/standar acuan tertentu yang telah ditetapkan (seperti KKM = 75).",
        alasanSalah: [
          "",
          "Independent Sample t-Test membutuhkan dua kelompok sampel terpisah, sedangkan di sini hanya ada satu kelas eksperimen dibanding konstanta KKM.",
          "Paired Sample t-Test membutuhkan dua pengukuran berpasangan pada tiap siswa, bukan satu skor post-test terhadap KKM.",
          "One-Way ANOVA membutuhkan tiga atau lebih kelompok sampel yang dibandingkan.",
          "Korelasi Pearson menguji hubungan dua variabel, bukan menguji apakah rata-rata melampaui nilai KKM."
        ]
      },
      {
        id: 21,
        topik: "Uji Komparatif — Uji Kesetaraan Kemampuan Awal",
        pertanyaan: `<p>Sebelum menerapkan perlakuan pada dua kelas berbeda (Kelas Kontrol dan Kelas Eksperimen), peneliti ingin memastikan apakah kemampuan awal (skor pre-test) siswa di kedua kelas tersebut setara atau berbeda secara signifikan. Karena membandingkan skor pre-test dari dua kelompok siswa yang berbeda, uji yang digunakan adalah ....</p>`,
        opsi: [
          "Paired Sample t-Test",
          "One Sample t-Test",
          "Independent Sample t-Test",
          "Regresi Sederhana",
          "Uji Wilcoxon Signed-Rank"
        ],
        kunci: 2, // C
        pembahasanBenar: "Meskipun datanya berupa skor pre-test, objek yang dibandingkan adalah dua kelompok siswa yang berbeda (Kelas Kontrol vs Kelas Eksperimen), sehingga kedua sampel bersifat independen dan diuji menggunakan Independent Sample t-Test.",
        alasanSalah: [
          "Paired Sample t-Test sering keliru dipilih karena melihat kata 'pre-test', padahal yang dibandingkan bukan pre-test vs post-test satu kelas melainkan dua kelas berbeda.",
          "One Sample t-Test hanya untuk satu kelas terhadap nilai konstanta tertentu.",
          "",
          "Regresi sederhana memodelkan pengaruh variabel X terhadap Y, bukan menguji kesetaraan rata-rata dua kelas.",
          "Wilcoxon Signed-Rank adalah uji non-parametrik untuk dua sampel berpasangan, bukan dua kelas independen."
        ]
      },
      {
        id: 22,
        topik: "Uji Komparatif — Keputusan Independent Sample t-Test",
        pertanyaan: `<p>Pada pengujian perbedaan hasil belajar fisika menggunakan <em>Independent Sample t-Test</em> (uji dua pihak, &alpha; = 0,05, df = 58), diperoleh nilai <strong>t_hitung = 2,645</strong> dan <strong>p-value (Sig. 2-tailed) = 0,011</strong> (diketahui <strong>t_tabel = 2,002</strong>). Keputusan pengujian hipotesis yang tepat adalah ....</p>`,
        opsi: [
          "H0 diterima karena p-value < 0,05",
          "H0 ditolak karena t_hitung (2,645) > t_tabel (2,002) dan Sig. (0,011) < 0,05, artinya ada perbedaan signifikan",
          "H0 diterima karena t_hitung lebih besar dari t_tabel",
          "Tidak dapat disimpulkan karena nilai df melebihi 50",
          "Perlakuan tidak memberikan perbedaan yang signifikan antar kelas"
        ],
        kunci: 1, // B
        pembahasanBenar: "Kriteria penolakan H₀ pada uji-t dua pihak adalah |t_hitung| > t_tabel atau Sig. (2-tailed) < 0,05. Karena 2,645 > 2,002 dan 0,011 < 0,05, maka H₀ ditolak, artinya terdapat perbedaan rata-rata hasil belajar yang signifikan.",
        alasanSalah: [
          "Ketika p-value < 0,05, keputusan yang benar adalah menolak H₀, bukan menerima H₀.",
          "",
          "Ketika |t_hitung| > t_tabel, statistik hitung jatuh di daerah kritis sehingga H₀ ditolak, bukan diterima.",
          "Uji-t berlaku untuk berapa pun nilai df (semakin besar df justru semakin mendekati distribusi normal baku).",
          "Karena H₀ ditolak (p = 0,011 < 0,05), perlakuan terbukti memberikan perbedaan yang signifikan antar kelas."
        ]
      },
      {
        id: 23,
        topik: "Uji Komparatif — Batas Jumlah Kelompok Uji-t",
        pertanyaan: `<p>Keterbatasan utama dari pengujian hipotesis komparatif menggunakan teknik uji-t (<em>t-test</em>) adalah jumlah maksimal kelompok atau perlakuan yang dapat dibandingkan secara langsung dalam satu kali pengujian hanya sebanyak ....</p>`,
        opsi: [
          "1 kelompok",
          "2 kelompok",
          "3 kelompok",
          "4 kelompok",
          "Tidak terbatas"
        ],
        kunci: 1, // B
        pembahasanBenar: "Uji-t komparatif antarkelompok hanya dirancang untuk membandingkan maksimal 2 kelompok rata-rata dalam satu pengujian. Jika membandingkan lebih dari 2 kelompok (misal 3 atau 4 model pembelajaran), peneliti harus menggunakan ANOVA agar terhindar dari peningkatan galat Tipe I.",
        alasanSalah: [
          "Uji-t independen maupun berpasangan dapat membandingkan 2 kelompok data, bukan terbatas hanya 1 kelompok.",
          "",
          "Membandingkan 3 kelompok secara serentak sudah memerlukan teknik One-Way ANOVA, bukan satu kali uji-t.",
          "Membandingkan 4 kelompok secara serentak wajib menggunakan ANOVA, bukan uji-t.",
          "Jumlah kelompok pada uji-t terbatas maksimal 2 kelompok per pengujian."
        ]
      },
      {
        id: 24,
        topik: "Uji Komparatif — Pemilihan ANOVA Tiga Kelompok",
        pertanyaan: `<p>Seorang dosen pendidikan fisika membandingkan efektivitas tiga metode praktikum (Praktikum Riil, Praktikum Virtual PhET, dan Praktikum Hibrida) terhadap penguasaan konsep gelombang pada tiga kelas yang berbeda. Teknik analisis statistik parametrik yang paling tepat untuk membandingkan ketiga kelompok tersebut secara serentak adalah ....</p>`,
        opsi: [
          "Independent Sample t-Test dilakukan tiga kali berturut-turut",
          "Paired Sample t-Test",
          "Analysis of Variance (ANOVA)",
          "Korelasi Product Moment Pearson",
          "Regresi Linier Sederhana"
        ],
        kunci: 2, // C
        pembahasanBenar: "ANOVA (Analysis of Variance) adalah teknik parametrik yang tepat untuk menguji perbedaan rata-rata lebih dari dua kelompok sampel independen (≥ 3 kelompok) secara simultan dengan tetap menjaga taraf galat Tipe I.",
        alasanSalah: [
          "Melakukan uji-t berulang kali antar pasangan kelompok menyebabkan inflasi peluang kesalahan Tipe I (familywise error).",
          "Paired Sample t-Test hanya untuk 2 pengukuran berpasangan pada subjek yang sama.",
          "",
          "Korelasi Pearson mengukur keeratan hubungan dua variabel kontinu, bukan perbandingan tiga metode praktikum.",
          "Regresi linier sederhana memodelkan prediksi variabel Y dari satu variabel kontinu X."
        ]
      },
      {
        id: 25,
        topik: "Uji Komparatif — Konsep Rasio F pada ANOVA",
        pertanyaan: `<p>Dalam uji <em>Analysis of Variance</em> (ANOVA), nilai rasio F hitung diperoleh dengan cara membandingkan dua sumber keragaman data, yaitu ....</p>`,
        opsi: [
          "Rata-rata kelompok tertinggi dibagi rata-rata kelompok terendah",
          "Varians antar kelompok (Between Groups) dibagi varians dalam kelompok (Within Groups)",
          "Jumlah kuadrat total dibagi derajat kebebasan galat",
          "Standar deviasi pre-test dibagi standar deviasi post-test",
          "Nilai signifikansi dibagi taraf kepercayaan"
        ],
        kunci: 1, // B
        pembahasanBenar: "Statistik uji F pada ANOVA merupakan rasio antara Mean Square Between Groups (varians antarkelompok akibat perbedaan perlakuan) dibagi dengan Mean Square Within Groups (varians dalam kelompok / galat acak alami).",
        alasanSalah: [
          "F hitung tidak diperoleh dari pembagian langsung nilai mean tertinggi terhadap mean terendah.",
          "",
          "Jumlah kuadrat total dibagi df total menghasilkan varians total, bukan statistik rasio F ANOVA.",
          "ANOVA tidak membagi standar deviasi pre-test dengan post-test.",
          "Nilai signifikansi (p-value) justru diperoleh dari distribusi F setelah F hitung ditemukan, bukan pembentuk rumus F."
        ]
      },

      // ==================== ANOVA Lanjutan & Post-Hoc (Soal 26–29) ====================
      {
        id: 26,
        topik: "Uji Komparatif — One-Way ANOVA Satu Faktor",
        pertanyaan: `<p>Peneliti menerapkan desain eksperimen untuk menguji pengaruh tiga variasi model pembelajaran (<em>Inquiry</em>, <em>Discovery</em>, dan <em>Project-Based Learning</em>) terhadap skor <em>Critical Thinking</em> (berpikir kritis) fisika siswa. Analisis statistik yang digunakan untuk menguji hipotesis utama tersebut adalah ....</p>`,
        opsi: [
          "One-Way ANOVA",
          "Two-Way ANOVA",
          "Paired t-Test",
          "Korelasi Parsial",
          "Regresi Logistik"
        ],
        kunci: 0, // A
        pembahasanBenar: "Karena hanya terdapat satu variabel bebas kategorik (faktor model pembelajaran yang terdiri atas 3 kategori) dan satu variabel terikat numerik (skor critical thinking), teknik yang digunakan adalah One-Way ANOVA (ANOVA satu jalur).",
        alasanSalah: [
          "",
          "Two-Way ANOVA digunakan apabila terdapat dua variabel bebas kategorik sekaligus (misalnya model pembelajaran dan kemampuan awal).",
          "Paired t-Test hanya untuk dua pengukuran berpasangan pada satu kelompok subjek.",
          "Korelasi parsial mengukur hubungan dua variabel kontinu dengan mengontrol variabel kontinu lainnya.",
          "Regresi logistik digunakan ketika variabel terikat bersifat dikotomis/kategorik, bukan skor numerik."
        ]
      },
      {
        id: 27,
        topik: "Uji Komparatif — Efek Interaksi Two-Way ANOVA",
        pertanyaan: `<p>Sebuah penelitian menggunakan desain faktorial 2&times;2 untuk menguji pengaruh Model Pembelajaran (PBL vs Konvensional) dan Gender (Laki-laki vs Perempuan) terhadap kemampuan <em>Critical Thinking</em> (CT) fisika menggunakan <em>Two-Way ANOVA</em>. Pada tabel <em>Tests of Between-Subjects Effects</em>, baris interaksi <strong>'Model * Gender'</strong> menunjukkan nilai <strong>Sig. (p-value) = 0,284</strong>. Dengan &alpha; = 0,05, keputusan hipotesis yang tepat adalah ....</p>`,
        opsi: [
          "H0 ditolak, terdapat interaksi signifikan antara model pembelajaran dan gender terhadap CT",
          "H0 diterima (gagal ditolak) karena p-value (0,284) > 0,05, artinya tidak terdapat efek interaksi yang signifikan antara model pembelajaran dan gender terhadap CT",
          "Model pembelajaran tidak berpengaruh sama sekali terhadap kemampuan CT siswa",
          "Kemampuan CT siswa laki-laki selalu lebih tinggi daripada siswa perempuan",
          "Analisis harus diulang karena nilai p-value lebih besar dari 0,05"
        ],
        kunci: 1, // B
        pembahasanBenar: "Pada Two-Way ANOVA, kaidah keputusan berlaku konsisten: jika p-value > 0,05 (0,284 > 0,05) maka H₀ diterima (gagal ditolak), artinya tidak terdapat efek interaksi yang signifikan antara model pembelajaran dan gender terhadap kemampuan Critical Thinking.",
        alasanSalah: [
          "Nilai p-value = 0,284 lebih besar dari 0,05 sehingga H₀ gagal ditolak (tidak ada interaksi signifikan).",
          "",
          "Tidak signifikannya baris interaksi 'Model * Gender' tidak berarti efek utama Model Pembelajaran tidak berpengaruh; efek utama diuji pada baris tersendiri.",
          "Baris interaksi p = 0,284 sama sekali tidak menunjukkan keunggulan rata-rata laki-laki atas perempuan.",
          "Nilai p-value > 0,05 adalah hasil empiris pengujian hipotesis yang sah dan tidak berarti analisis salah atau harus diulang."
        ]
      },
      {
        id: 28,
        topik: "Uji Komparatif — Tujuan Uji Lanjut (Post-Hoc Test)",
        pertanyaan: `<p>Setelah melakukan analisis <em>One-Way ANOVA</em> terhadap empat model pembelajaran fisika dan diperoleh hasil bahwa nilai <strong>Sig. = 0,002 (&lt; 0,05)</strong>, langkah analisis lanjutan (<em>Post-Hoc Test</em>) wajib dilakukan oleh peneliti dengan tujuan untuk ....</p>`,
        opsi: [
          "Menguji kembali apakah data keempat kelompok berdistribusi normal",
          "Mengetahui pasangan kelompok mana saja yang memiliki perbedaan rata-rata secara signifikan",
          "Menghitung koefisien determinasi dari model pembelajaran",
          "Menggabungkan keempat kelompok menjadi dua kelompok besar",
          "Menentukan ukuran sampel minimum pada penelitian berikutnya"
        ],
        kunci: 1, // B
        pembahasanBenar: "Hasil ANOVA yang signifikan (Sig. < 0,05) hanya memberi tahu secara menyeluruh (omnibus) bahwa minimal ada satu pasang kelompok yang berbeda, tetapi belum menunjuk pasangan kelompok mana yang berbeda. Oleh karena itu diperlukan uji lanjut (Post-Hoc Test).",
        alasanSalah: [
          "Uji normalitas adalah uji prasyarat yang dilakukan sebelum ANOVA, bukan tujuan dari uji Post-Hoc.",
          "",
          "Besar pengaruh pada ANOVA diukur dengan Eta Squared (η²), bukan melalui uji perbandingan ganda Post-Hoc.",
          "Uji Post-Hoc membandingkan pasangan antar keempat kelompok secara langsung tanpa meleburnya menjadi dua kelompok.",
          "Penentuan ukuran sampel minimum merupakan bagian perencanaan desain riset (power analysis), bukan fungsi Post-Hoc."
        ]
      },
      {
        id: 29,
        topik: "Uji Komparatif — Pemilihan Jenis Post-Hoc Varians Homogen",
        pertanyaan: `<p>Dalam pengujian lanjut (<em>Post-Hoc Test</em>) setelah uji <em>One-Way ANOVA</em>, apabila hasil uji Levene sebelumnya menunjukkan bahwa varians antar kelompok bersifat homogen (<em>Equal Variances Assumed</em>), jenis uji lanjut yang lazim digunakan adalah ....</p>`,
        opsi: [
          "Uji Tukey HSD atau Scheffe",
          "Uji Games-Howell",
          "Uji Tamhane's T2",
          "Uji Mann-Whitney U",
          "Uji Kruskal-Wallis"
        ],
        kunci: 0, // A
        pembahasanBenar: "Uji Tukey HSD, Bonferroni, dan Scheffe adalah uji Post-Hoc parametrik yang digunakan ketika asumsi homogenitas varians terpenuhi (Equal Variances Assumed).",
        alasanSalah: [
          "",
          "Uji Games-Howell digunakan sebagai uji Post-Hoc ketika asumsi homogenitas varians TIDAK terpenuhi (Equal Variances Not Assumed).",
          "Uji Tamhane's T2 juga digunakan khusus ketika varians antarkelompok tidak homogen.",
          "Uji Mann-Whitney U adalah uji non-parametrik untuk membandingkan dua kelompok independen.",
          "Uji Kruskal-Wallis adalah alternatif non-parametrik pengganti One-Way ANOVA ketika data tidak berdistribusi normal."
        ]
      },

      // ==================== Korelasi Pearson & Regresi Linier (Soal 30–35) ====================
      {
        id: 30,
        topik: "Korelasi & Regresi — Interpretasi Korelasi Pearson",
        pertanyaan: `<p>Seorang peneliti menguji hubungan antara kemandirian belajar (X) dan hasil belajar fisika (Y) pada 40 siswa menggunakan korelasi <em>Pearson Product Moment</em>. Diperoleh nilai <strong>r_hitung = 0,642</strong> dengan <strong>p-value (Sig. 2-tailed) = 0,000</strong> (diketahui <strong>r_tabel pada &alpha; = 0,05 untuk N = 40 adalah 0,312</strong>). Kesimpulan yang paling tepat adalah ....</p>`,
        opsi: [
          "Tidak ada hubungan signifikan karena r_hitung < 1",
          "Terdapat hubungan positif yang signifikan dan kuat antara kemandirian belajar dan hasil belajar fisika karena r_hitung (0,642) > r_tabel (0,312) dan p-value < 0,05",
          "Terdapat hubungan negatif yang signifikan antara kedua variabel",
          "Kemandirian belajar menyebabkan hasil belajar fisika meningkat sebesar 64,2%",
          "Hubungan bersifat kebetulan karena nilai p-value sama dengan nol"
        ],
        kunci: 1, // B
        pembahasanBenar: "Korelasi dinyatakan signifikan karena |r_hitung| > r_tabel (0,642 > 0,312) dan p-value < 0,05. Tanda positif pada r = 0,642 menunjukkan arah hubungan positif (searah) dengan tingkat keeratan pada kategori kuat (0,60–0,799).",
        alasanSalah: [
          "Koefisien korelasi r memang berada pada rentang −1 hingga +1; signifikansi dinilai dari perbandingan terhadap r_tabel dan α, bukan harus > 1.",
          "",
          "Nilai r_hitung = +0,642 bertanda positif, sehingga hubungannya searah (positif), bukan negatif.",
          "Korelasi tidak membuktikan sebab-akibat langsung, dan kontribusi varians ditentukan oleh r² = (0,642)² ≈ 41,2%, bukan 64,2%.",
          "Penulisan Sig. = 0,000 di SPSS berarti p < 0,001 yang justru membuktikan hubungan sangat signifikan (bukan kebetulan)."
        ]
      },
      {
        id: 31,
        topik: "Korelasi & Regresi — Makna Korelasi Negatif",
        pertanyaan: `<p>Hasil analisis korelasi Pearson antara kecemasan menghadapi ujian fisika (X) dengan skor ujian akhir fisika (Y) menghasilkan nilai <strong>r_hitung = &minus;0,580 (p = 0,001)</strong>. Makna dari tanda negatif (&minus;) pada koefisien korelasi tersebut adalah ....</p>`,
        opsi: [
          "Perhitungan statistik mengalami kesalahan input data",
          "Tidak terdapat hubungan sama sekali antara kecemasan dan skor ujian fisika",
          "Hubungan berlawanan arah: semakin tinggi tingkat kecemasan siswa, semakin rendah skor ujian fisika yang diperoleh",
          "Pengaruh kecemasan terhadap skor ujian sebesar -58%",
          "Data kecemasan tidak memenuhi syarat skala interval/rasio"
        ],
        kunci: 2, // C
        pembahasanBenar: "Nilai koefisien korelasi Pearson (r) berkisar antara −1 hingga +1. Tanda negatif (−) menunjukkan arah korelasi terbalik (berlawanan arah): kenaikan pada variabel X (kecemasan) diikuti kecenderungan penurunan pada variabel Y (skor ujian fisika).",
        alasanSalah: [
          "Nilai r negatif sepenuhnya normal dan valid dalam statistika selama berada dalam rentang −1 ≤ r ≤ +1.",
          "Ketiadaan hubungan ditunjukkan oleh r ≈ 0 dan p > 0,05, sedangkan r = −0,580 (p = 0,001) adalah korelasi yang signifikan.",
          "",
          "Proporsi keragaman yang dijelaskan adalah R² = (−0,580)² = 33,64% (selalu positif), bukan −58%.",
          "Tanda negatif pada r menunjukkan arah kemiringan hubungan, bukan pelanggaran skala pengukuran data."
        ]
      },
      {
        id: 32,
        topik: "Korelasi & Regresi — Perbedaan Korelasi vs Regresi",
        pertanyaan: `<p>Perbedaan mendasar antara analisis korelasi Pearson dengan analisis regresi linier sederhana dalam penelitian pendidikan fisika terletak pada ....</p>`,
        opsi: [
          "Korelasi hanya untuk data kualitatif, sedangkan regresi untuk data kuantitatif",
          "Korelasi hanya mengukur derajat/keeratan dan arah hubungan dua variabel, sedangkan regresi memodelkan pengaruh fungsional serta memprediksi nilai variabel terikat (Y) berdasarkan variabel bebas (X)",
          "Korelasi menghasilkan nilai F hitung, sedangkan regresi hanya menghasilkan nilai t hitung",
          "Regresi tidak memerlukan uji normalitas residu, sedangkan korelasi wajib",
          "Korelasi membutuhkan minimal tiga variabel, sedangkan regresi cukup dua variabel"
        ],
        kunci: 1, // B
        pembahasanBenar: "Korelasi mengukur kekuatan (derajat keeratan) dan arah asosiasi simetris antar dua variabel, sedangkan regresi membentuk persamaan matematis fungsional (Ŷ = a + bX) untuk mengestimasi/memprediksi nilai variabel terikat Y dari perubahan nilai variabel bebas X.",
        alasanSalah: [
          "Baik korelasi Pearson maupun regresi linier sederhana sama-sama digunakan untuk data kuantitatif (interval/rasio).",
          "",
          "Justru analisis regresi di SPSS menampilkan tabel ANOVA (F hitung) sekaligus tabel Coefficients (t hitung).",
          "Analisis regresi linier klasik justru mensyaratkan asumsi normalitas nilai residual.",
          "Korelasi Pearson bivariat maupun regresi linier sederhana sama-sama melibatkan dua variabel."
        ]
      },
      {
        id: 33,
        topik: "Korelasi & Regresi — Prediksi Persamaan Regresi Linier",
        pertanyaan: `<p>Diketahui persamaan regresi linier sederhana yang memodelkan hubungan antara total jam belajar mandiri dalam satu semester (X) dengan skor indeks prestasi fisika (Y) adalah <strong>Y = 200 + 40X</strong>. Jika seorang mahasiswa memiliki total jam belajar mandiri <strong>X = 20 jam</strong>, maka nilai prediksi skor Y mahasiswa tersebut adalah ....</p>`,
        opsi: [
          "600",
          "800",
          "1.000",
          "1.200",
          "4.200"
        ],
        kunci: 2, // C
        pembahasanBenar: "Substitusikan nilai X = 20 ke dalam persamaan regresi: Y = 200 + 40(20) = 200 + 800 = 1.000.",
        alasanSalah: [
          "600 diperoleh jika keliru mengurangi 800 − 200 alih-alih menjumlahkannya.",
          "800 hanya menghitung suku 40 × 20 tanpa menambahkan konstanta intersep 200.",
          "",
          "1.200 diperoleh jika keliru menghitung konstanta atau mengalikan 40 × 25.",
          "4.200 diperoleh jika menjumlahkan 200 + 40 terlebih dahulu menjadi 240 atau salah mengalikan 200 × 20 + 200."
        ]
      },
      {
        id: 34,
        topik: "Korelasi & Regresi — Koefisien Determinasi (R Square)",
        pertanyaan: `<p>Pada tabel <em>Model Summary</em> hasil analisis regresi linier pengaruh efikasi diri (<em>self-efficacy</em>) terhadap literasi fisika siswa, tercantum nilai <strong>R = 0,700</strong> dan <strong>R Square = 0,490</strong>. Interpretasi yang tepat untuk nilai <em>R Square</em> (koefisien determinasi) tersebut adalah ....</p>`,
        opsi: [
          "Korelasi antara efikasi diri dan literasi fisika sebesar 49%",
          "Sebesar 49% variasi/perubahan pada literasi fisika siswa dapat dijelaskan oleh efikasi diri, sedangkan sisanya 51% dipengaruhi faktor lain di luar model",
          "Efikasi diri meningkatkan nilai ujian fisika siswa sebesar 0,49 poin setiap pertemuan",
          "Tingkat kesalahan prediksi model regresi adalah sebesar 49%",
          "Sebanyak 49 siswa dari total sampel tuntas KKM fisika"
        ],
        kunci: 1, // B
        pembahasanBenar: "Koefisien determinasi (R² = 0,490 atau 49%) menunjukkan proporsi varians/keragaman variabel terikat (literasi fisika) yang mampu dijelaskan oleh variabel bebas (efikasi diri) dalam model regresi, sementara 51% sisanya dijelaskan oleh faktor lain di luar model.",
        alasanSalah: [
          "Koefisien korelasi (R) pada output tersebut adalah 0,700, sedangkan 0,490 adalah koefisien determinasi (R²).",
          "",
          "Kenaikan poin Y per satuan X ditunjukkan oleh koefisien regresi (slope b) pada tabel Coefficients, bukan R Square.",
          "49% justru merupakan proporsi varians yang berhasil dijelaskan oleh model, bukan tingkat kesalahan prediksi.",
          "R Square menyatakan persentase penjelasan varians variabel Y, bukan jumlah siswa yang tuntas KKM."
        ]
      },
      {
        id: 35,
        topik: "Korelasi & Regresi — Sifat Koefisien Korelasi Pearson",
        pertanyaan: `<p>Manakah pernyataan di bawah ini yang <strong>PALING BENAR</strong> mengenai konsep korelasi dalam statistika penelitian pendidikan?</p>`,
        opsi: [
          "Nilai koefisien korelasi r = -0,85 menunjukkan hubungan yang lebih lemah dibandingkan r = +0,40",
          "Korelasi yang tinggi dan signifikan secara otomatis membuktikan adanya hubungan sebab-akibat (kausalitas) langsung",
          "Nilai koefisien korelasi Pearson selalu berada pada rentang -1 ≤ r ≤ +1",
          "Jika nilai r = 0, maka dua variabel pasti tidak memiliki hubungan dalam bentuk apa pun (termasuk non-linier)",
          "Koefisien korelasi akan berubah nilainya jika satuan pengukuran variabel diubah dari cm ke meter"
        ],
        kunci: 2, // C
        pembahasanBenar: "Nilai koefisien korelasi Pearson selalu berada dalam interval tertutup [−1, +1]. Tanda +/− hanya menunjukkan arah hubungan, kekuatan dilihat dari |r|, korelasi tidak otomatis membuktikan kausalitas, dan r bebas dari satuan (scale-invariant).",
        alasanSalah: [
          "Kekuatan korelasi diukur dari nilai mutlak |r|; karena |−0,85| = 0,85 > |+0,40| = 0,40, maka r = −0,85 jauh lebih kuat.",
          "Correlation does not imply causation: korelasi tinggi bisa disebabkan oleh variabel perancu ketiga (confounding variable).",
          "",
          "Nilai r Pearson = 0 hanya menunjukkan tidak adanya korelasi linier, namun kedua variabel masih mungkin berhubungan kuat secara non-linier (misal kurva kuadratik U).",
          "Koefisien korelasi Pearson terstandardisasi (tak berdimensi) sehingga tidak berubah saat satuan diubah secara linier dari cm ke meter."
        ]
      },

      // ==================== Analisis Data & Pendekatan Kualitatif (Soal 36–41) ====================
      {
        id: 36,
        topik: "Penelitian Kualitatif — Siklus Interaktif Miles & Huberman",
        pertanyaan: `<p>Menurut model interaktif analisis data kualitatif dari <strong>Miles dan Huberman</strong>, aktivitas analisis data dilakukan secara interaktif dan berlangsung terus-menerus hingga tuntas sampai datanya jenuh. Komponen-komponen utama dalam siklus analisis data Miles dan Huberman meliputi ....</p>`,
        opsi: [
          "Observasi, Hipotesis, Eksperimen, dan Generalisasi",
          "Reduksi Data (Data Reduction), Penyajian Data (Data Display), dan Penarikan Kesimpulan/Verifikasi (Conclusion Drawing/Verification)",
          "Pengkodean Terbuka, Pengkodean Berporos, dan Pengkodean Selektif",
          "Uji Validitas, Uji Reliabilitas, Uji Normalitas, dan Uji Hipotesis",
          "Perencanaan, Tindakan, Pengamatan, dan Refleksi"
        ],
        kunci: 1, // B
        pembahasanBenar: "Model interaktif Miles & Huberman terdiri dari tiga alur kegiatan utama yang saling berinteraksi bersama pengumpulan data: Reduksi Data (kondensasi/reduksi data), Penyajian Data (data display), dan Penarikan Kesimpulan/Verifikasi (conclusion drawing/verification).",
        alasanSalah: [
          "Observasi, hipotesis, eksperimen, dan generalisasi adalah tahapan metode ilmiah kuantitatif-eksperimental.",
          "",
          "Open coding, axial coding, dan selective coding adalah tahapan analisis khusus dalam pendekatan Grounded Theory (Strauss & Corbin).",
          "Uji normalitas dan uji hipotesis merupakan prosedur analisis statistik kuantitatif.",
          "Perencanaan, tindakan, pengamatan, dan refleksi adalah siklus Penelitian Tindakan Kelas (PTK / Kemmis & McTaggart)."
        ]
      },
      {
        id: 37,
        topik: "Penelitian Kualitatif — Proses Coding",
        pertanyaan: `<p>Setelah melakukan wawancara mendalam dengan guru fisika mengenai kendala penerapan praktikum berbasis STEM, peneliti membaca transkrip wawancara baris demi baris lalu memberikan label singkat seperti <em>'keterbatasan alat lab'</em>, <em>'alokasi waktu kurang'</em>, dan <em>'kurang pelatihan guru'</em> pada potongan kutipan yang relevan. Kegiatan pemberian label ringkas pada segmen data wawancara tersebut dinamakan ....</p>`,
        opsi: [
          "Triangulasi sumber",
          "Coding (pengkodean)",
          "Member checking",
          "Display matriks",
          "Saturasi data"
        ],
        kunci: 1, // B
        pembahasanBenar: "Coding (pengkodean) adalah proses analitis memberikan label atau kata kunci singkat pada segmen-segmen data mentah (seperti kutipan transkrip wawancara) untuk mengidentifikasi makna inti sebelum dikelompokkan menjadi kategori dan tema.",
        alasanSalah: [
          "Triangulasi sumber adalah pengecekan keabsahan data dengan membandingkan informasi dari beberapa sumber informan berbeda.",
          "",
          "Member checking adalah mengonfirmasikan hasil transkrip atau interpretasi peneliti kepada informan untuk menjamin kredibilitas.",
          "Display matriks adalah penyajian data tereduksi ke dalam tabel/matriks lintas kategori, bukan pemberian label baris demi baris.",
          "Saturasi data (kejenuhan data) adalah kondisi ketika pengumpulan data baru tidak lagi memunculkan informasi/kategori baru."
        ]
      },
      {
        id: 38,
        topik: "Penelitian Kualitatif — Tahap Penyajian Data (Data Display)",
        pertanyaan: `<p>Seorang peneliti kualitatif telah merangkum hasil wawancara dari 6 informan (guru dan siswa) ke dalam sebuah tabel matriks perbandingan berdasarkan kategori miskonsepsi fisika yang muncul agar pola persamaan dan perbedaannya mudah dibaca. Dalam tahapan analisis Miles dan Huberman, penyusunan matriks tersebut termasuk ke dalam tahap ....</p>`,
        opsi: [
          "Pengumpulan Data (Data Collection)",
          "Reduksi Data (Data Reduction)",
          "Penyajian Data (Data Display)",
          "Penarikan Kesimpulan (Conclusion Drawing)",
          "Audit Trail"
        ],
        kunci: 2, // C
        pembahasanBenar: "Dalam kerangka Miles dan Huberman, pengorganisasian data yang telah direduksi ke dalam bentuk teks naratif terstruktur, bagan, jaringan, maupun tabel matriks perbandingan merupakan wujud dari tahap Penyajian Data (Data Display) untuk memudahkan penarikan kesimpulan.",
        alasanSalah: [
          "Pengumpulan data adalah proses menjaring data mentah di lapangan (wawancara, observasi, dokumentasi).",
          "Reduksi data adalah kegiatan memilah, memfokuskan, dan mengode transkrip mentah sebelum disusun ke matriks penyajian.",
          "",
          "Penarikan kesimpulan dilakukan setelah peneliti membaca pola hubungan yang tampak jelas dari matriks penyajian data.",
          "Audit trail adalah penelusuran jejak rekam prosedur dan bukti penelitian untuk menguji dependabilitas/konfirmabilitas."
        ]
      },
      {
        id: 39,
        topik: "Penelitian Kualitatif — Pendekatan Fenomenologi",
        pertanyaan: `<p>Seorang peneliti ingin menggali secara mendalam esensi pengalaman subjektif dan pemaknaan batiniah para mahasiswa pendidikan fisika tunanetra saat mengikuti perkuliahan praktikum optika. Jenis pendekatan penelitian kualitatif yang paling sesuai untuk tujuan tersebut adalah ....</p>`,
        opsi: [
          "Studi Kasus (Case Study)",
          "Fenomenologi (Phenomenology)",
          "Etnografi (Ethnography)",
          "Grounded Theory",
          "Penelitian Naratif"
        ],
        kunci: 1, // B
        pembahasanBenar: "Fenomenologi berfokus menggali dan mendeskripsikan secara mendalam esensi pengalaman hidup subjektif (lived experiences) serta pemaknaan kesadaran sekelompok individu yang mengalami suatu fenomena khusus.",
        alasanSalah: [
          "Studi kasus berfokus pada analisis komprehensif suatu sistem/unit kasus yang terikat batas waktu dan tempat (bounded system).",
          "",
          "Etnografi berfokus pada pola kebudayaan, nilai, adat, dan perilaku sosial suatu kelompok budaya dalam kurun waktu lama.",
          "Grounded theory bertujuan merumuskan suatu teori substantif baru mengenai proses/interaksi sosial yang berakar dari data lapangan.",
          "Penelitian naratif berfokus merangkai kronologi cerita perjalanan hidup satu atau sedikit individu secara biografis."
        ]
      },
      {
        id: 40,
        topik: "Penelitian Kualitatif — Pendekatan Studi Kasus",
        pertanyaan: `<p>Peneliti melakukan investigasi mendalam dan komprehensif terhadap sebuah sekolah menengah di daerah terpencil yang secara unik berhasil menjuarai Olimpiade Fisika Nasional tiga tahun berturut-turut meski tanpa fasilitas laboratorium memadai. Jenis penelitian kualitatif yang membatasi kajian pada suatu sistem terikat (<em>bounded system</em>) secara mendalam ini adalah ....</p>`,
        opsi: [
          "Grounded Theory",
          "Fenomenologi",
          "Studi Kasus (Case Study)",
          "Etnografi",
          "Analisis Konten"
        ],
        kunci: 2, // C
        pembahasanBenar: "Studi Kasus (Case Study) meneliti secara mendalam, intensif, dan holistik suatu kasus spesifik atau sistem yang terikat oleh waktu dan tempat (bounded system)—seperti satu sekolah unik—dengan memanfaatkan berbagai sumber bukti.",
        alasanSalah: [
          "Grounded theory difokuskan untuk membangun teori baru dari proses sosial, bukan memotret keunikan sebuah institusi/sistem terikat.",
          "Fenomenologi mengkaji esensi kesadaran batiniah pengalaman hidup individu, bukan sistem organisasi sekolah secara multi-sumber.",
          "",
          "Etnografi meneliti sistem budaya dan adat masyarakat dalam waktu panjang, bukan keunikan prestasi program satu sekolah.",
          "Analisis konten berfokus pada penelaahan sistematis isi dokumen atau teks komunikasi."
        ]
      },
      {
        id: 41,
        topik: "Penelitian Kualitatif — Pendekatan Etnografi",
        pertanyaan: `<p>Apabila seorang peneliti pendidikan fisika tinggal bersama komunitas adat dalam waktu lama untuk mempelajari bagaimana nilai-nilai budaya lokal, bahasa, dan praktik keseharian masyarakat tersebut membentuk pemahaman etnofisika mereka, maka pendekatan kualitatif yang digunakan adalah ....</p>`,
        opsi: [
          "Etnografi (Ethnography)",
          "Fenomenologi",
          "Grounded Theory",
          "Biografi Naratif",
          "Eksperimen Kuasi"
        ],
        kunci: 0, // A
        pembahasanBenar: "Etnografi bertujuan mendeskripsikan dan menafsirkan pola-pola budaya, nilai lokal, bahasa, kepercayaan, dan praktik keseharian yang dianut bersama oleh suatu komunitas masyarakat melalui keterlibatan langsung di latar alamiahnya dalam waktu lama.",
        alasanSalah: [
          "",
          "Fenomenologi menggali esensi pengalaman psikologis/subjektif atas suatu peristiwa, bukan pola budaya komunitas adat.",
          "Grounded theory diarahkan untuk menghasilkan konstruksi teori baru tentang tahapan suatu proses sosial.",
          "Biografi naratif menceritakan riwayat hidup personal tokoh/individu, bukan sistem budaya kolektif komunitas adat.",
          "Eksperimen kuasi merupakan desain penelitian kuantitatif untuk menguji perlakuan, bukan penelitian kualitatif budaya."
        ]
      },

      // ==================== Pelaporan Hasil, Pembahasan, Kesimpulan & Etika (Soal 42–50) ====================
      {
        id: 42,
        topik: "Pelaporan Ilmiah — Fungsi Bagian Hasil (Results)",
        pertanyaan: `<p>Dalam penulisan artikel ilmiah atau laporan penelitian pendidikan fisika, fungsi utama dari bagian <strong>Hasil (<em>Results</em>)</strong> adalah ....</p>`,
        opsi: [
          "Menafsirkan makna temuan secara spekulatif dan membandingkannya dengan teori ahli",
          "Menyajikan temuan data penelitian yang telah diolah secara objektif, sistematis, dan jelas tanpa menyertakan opini subjektif penulis",
          "Menjelaskan latar belakang masalah dan tinjauan pustaka secara rinci",
          "Memberikan rekomendasi kebijakan kepada kepala sekolah dan dinas pendidikan",
          "Menguraikan kelemahan instrumen penelitian yang digunakan"
        ],
        kunci: 1, // B
        pembahasanBenar: "Bagian Hasil (Results) berfungsi melaporkan temuan data empiris yang telah dianalisis (baik statistik maupun temuan kualitatif) secara lugas, objektif, sistematis, dan jelas sesuai pertanyaan penelitian tanpa dicampuri opini subjektif penulis.",
        alasanSalah: [
          "Penafsiran teoretis dan pembandingan dengan literatur ahli merupakan fungsi bagian Pembahasan (Discussion), bukan Hasil.",
          "",
          "Latar belakang masalah berada di Pendahuluan (Bab I) dan tinjauan pustaka berada di Kajian Teori (Bab II).",
          "Rekomendasi kebijakan merupakan bagian dari Saran/Implikasi di akhir laporan.",
          "Uraian keterbatasan penelitian dan instrumen dibahas secara reflektif di bagian Pembahasan atau Keterbatasan Penelitian."
        ]
      },
      {
        id: 43,
        topik: "Pelaporan Ilmiah — Fungsi Bagian Pembahasan (Discussion)",
        pertanyaan: `<p>Setelah data disajikan pada bagian Hasil, penulis menyusun bagian <strong>Pembahasan (<em>Discussion</em>)</strong>. Fungsi paling esensial dari bagian Pembahasan dalam artikel penelitian pendidikan fisika adalah ....</p>`,
        opsi: [
          "Mengulang kembali seluruh angka mentah yang sudah tercantum di dalam tabel hasil",
          "Menjelaskan mengapa dan bagaimana hasil tersebut terjadi, menafsirkan maknanya secara teoretis, serta membandingkannya dengan temuan penelitian terdahulu",
          "Menuliskan daftar pustaka yang digunakan selama penyusunan proposal",
          "Mendeskripsikan prosedur pengambilan sampel secara kronologis",
          "Menyajikan identitas lengkap seluruh siswa yang menjadi responden"
        ],
        kunci: 1, // B
        pembahasanBenar: "Bagian Discussion berfungsi menjawab makna ilmiah di balik temuan, menjelaskan mekanisme teoretis/pedagogis mengapa dan bagaimana hasil tersebut terjadi, serta membandingkan/mengontraskannya dengan temuan penelitian terdahulu.",
        alasanSalah: [
          "Sekadar mengulang angka mentah dari tabel Hasil tanpa interpretasi analitis bukan merupakan pembahasan yang baik.",
          "",
          "Daftar referensi ditempatkan khusus pada bagian Daftar Pustaka di akhir naskah.",
          "Prosedur pengambilan sampel diuraikan pada bagian Metode Penelitian, bukan Pembahasan.",
          "Menampilkan identitas pribadi responden justru melanggar etika kerahasiaan subjek penelitian (confidentiality)."
        ]
      },
      {
        id: 44,
        topik: "Pelaporan Ilmiah — Penyajian Output SPSS/JASP Standar APA",
        pertanyaan: `<p>Dalam pelaporan hasil uji statistik di naskah skripsi atau jurnal ilmiah sesuai standar <strong>APA (<em>American Psychological Association</em>)</strong>, cara menyajikan output dari aplikasi SPSS/JASP yang paling tepat adalah ....</p>`,
        opsi: [
          "Menempelkan seluruh gambar tangkapan layar (screenshot) mentah tabel SPSS secara langsung ke dalam bab hasil",
          "Menyusun ulang informasi statistik kunci (seperti nilai M, SD, t atau F, df, dan nilai p eksak) ke dalam narasi atau tabel ringkas yang rapi tanpa garis vertikal",
          "Hanya menuliskan kalimat 'hipotesis diterima' tanpa mencantumkan angka statistik maupun nilai p",
          "Menyalin seluruh kode sintaks program statistik di bagian utama pembahasan",
          "Membulatkan semua nilai signifikansi menjadi 0 atau 1 saja"
        ],
        kunci: 1, // B
        pembahasanBenar: "Sesuai standar akademik APA, output mentah aplikasi statistik (screenshot SPSS) tidak ditempel langsung di bab hasil; peneliti harus menyarikan parameter kunci (M, SD, statistik uji t/F, df, dan nilai p eksak) ke dalam narasi teks atau tabel format APA tanpa garis vertikal.",
        alasanSalah: [
          "Menempel screenshot mentah tabel SPSS di tubuh utama artikel/skripsi tidak memenuhi standar tata tulis ilmiah APA.",
          "",
          "Menyatakan keputusan hipotesis tanpa bukti parameter statistik dan nilai p membuat klaim tidak dapat diverifikasi pembaca.",
          "Kode sintaks analisis jika diperlukan cukup diletakkan di lampiran atau repositori suplemen, bukan di tubuh utama pembahasan.",
          "Nilai p tidak boleh dibulatkan menjadi 0 atau 1 bulat (ditulis eksak dua/tiga desimal, atau p < 0,001 bila sangat kecil)."
        ]
      },
      {
        id: 45,
        topik: "Pelaporan Ilmiah — Etika Membahas Hasil Berbeda",
        pertanyaan: `<p>Hasil penelitian Anda menunjukkan bahwa penggunaan simulasi virtual justru tidak meningkatkan pemahaman konsep rangkaian listrik dibanding praktikum riil, yang bertentangan dengan mayoritas penelitian terdahulu. Sikap dan langkah ilmiah yang paling tepat dilakukan pada bagian Pembahasan adalah ....</p>`,
        opsi: [
          "Memanipulasi data sampel agar hasilnya menjadi signifikan dan selaras dengan teori",
          "Menghapus referensi penelitian terdahulu yang bertentangan dari daftar pustaka",
          "Melaporkan hasil secara jujur sambil menganalisis faktor kontekstual penyebab perbedaan (seperti keterbatasan perangkat, durasi perlakuan, atau karakteristik siswa)",
          "Menyatakan bahwa seluruh penelitian terdahulu pasti keliru dalam mengambil data",
          "Menghentikan penulisan laporan karena dianggap gagal membuktikan hipotesis"
        ],
        kunci: 2, // C
        pembahasanBenar: "Integritas ilmiah menuntut pelaporan hasil apa adanya secara jujur. Perbedaan dengan studi terdahulu justru menjadi kontribusi diskusi ilmiah yang kaya dengan menganalisis faktor kontekstual, moderator, durasi perlakuan, atau karakteristik sampel yang memengaruhinya.",
        alasanSalah: [
          "Memanipulasi data (falsifikasi) merupakan pelanggaran berat etika akademik dan kejujuran ilmiah.",
          "Menyembunyikan literatur yang bertentangan (cherry-picking) merusak objektivitas kajian ilmiah.",
          "",
          "Menyalahkan seluruh penelitian terdahulu tanpa dasar metodologis yang objektif merupakan sikap tidak ilmiah.",
          "Hipotesis penelitian bukan pernyataan yang wajib dipaksakan terbukti; hasil penolakan hipotesis tetap sah dan layak dilaporkan."
        ]
      },
      {
        id: 46,
        topik: "Pelaporan Ilmiah — Kalimat Pelaporan Statistika Ilmiah",
        pertanyaan: `<p>Manakah contoh kalimat penulisan bagian Hasil (<em>Results</em>) yang paling tepat dan memenuhi kaidah pelaporan statistika ilmiah?</p>`,
        opsi: [
          "'Dari output SPSS terlihat Sig. 0,003 jadi model PBL sangat bagus sekali untuk fisika.'",
          "'Terdapat perbedaan signifikan skor pemahaman konsep fisika antara kelas PBL (M = 82,40; SD = 5,12) dan kelas kontrol (M = 74,15; SD = 6,08), t(58) = 5,68; p < 0,001.'",
          "'Hasilnya terbukti meningkat karena siswa terlihat sangat antusias saat berdiskusi kelompok.'",
          "'Lihat Tabel 4.1 untuk mengetahui semua hasil hitungannya.'",
          "'Nilai t hitung sebesar 5,68 membuktikan bahwa kurikulum merdeka berhasil diterapkan.'"
        ],
        kunci: 1, // B
        pembahasanBenar: "Kalimat tersebut memenuhi standar pelaporan statistika ilmiah (APA) karena menyajikan statistik deskriptif lengkap tiap kelompok (Mean dan SD), statistik uji beserta derajat kebebasannya t(58) = 5,68, serta nilai probabilitas p < 0,001 secara objektif dan lugas.",
        alasanSalah: [
          "Menggunakan bahasa penilaian subjektif ('sangat bagus sekali') dan tidak mencantumkan M, SD, nilai t, maupun df.",
          "",
          "Menggunakan kesan pengamatan subjektif untuk mengklaim peningkatan skor kuantitatif tanpa bukti angka uji statistik.",
          "Narasi bagian Hasil wajib menyoroti temuan utama dari tabel, bukan sekadar menyuruh pembaca melihat tabel sendiri.",
          "Melompat pada klaim kebijakan makro ('kurikulum merdeka berhasil') yang berada di luar variabel yang diuji oleh statistik t."
        ]
      },
      {
        id: 47,
        topik: "Kesimpulan & Saran — Prinsip Menyusun Kesimpulan",
        pertanyaan: `<p>Prinsip utama dalam menyusun bagian <strong>Kesimpulan</strong> pada Bab V skripsi pendidikan fisika adalah ....</p>`,
        opsi: [
          "Memasukkan kutipan teori baru dari para ahli yang belum dibahas di Bab II",
          "Menjawab secara langsung, padat, dan tegas setiap poin rumusan masalah penelitian berdasarkan bukti temuan yang diperoleh",
          "Menyalin ulang seluruh paragraf pada bagian pembahasan secara utuh",
          "Mencantumkan seluruh rumus statistik yang digunakan dalam analisis data",
          "Membahas kendala teknis perizinan penelitian di sekolah"
        ],
        kunci: 1, // B
        pembahasanBenar: "Kesimpulan harus berkorelasi lurus (selaras) dan menjawab secara langsung, padat, serta tegas setiap poin pertanyaan penelitian atau rumusan masalah yang diajukan pada Bab I berdasarkan bukti temuan empiris yang diperoleh.",
        alasanSalah: [
          "Kesimpulan tidak boleh memunculkan kutipan teori baru yang belum pernah dibahas pada bab-bab sebelumnya.",
          "",
          "Menyalin ulang seluruh paragraf pembahasan membuat kesimpulan bertele-tele dan kehilangan ketegasan intisarinya.",
          "Rumus statistik ditempatkan pada Bab III (Metode Penelitian), bukan di bagian Kesimpulan.",
          "Kendala teknis administratif bukan merupakan jawaban atas rumusan masalah ilmiah penelitian."
        ]
      },
      {
        id: 48,
        topik: "Kesimpulan & Saran — Implikasi Praktis Penelitian",
        pertanyaan: `<p>Pada Bab V laporan penelitian, selain kesimpulan, peneliti juga menuliskan implikasi penelitian. Contoh pernyataan yang menunjukkan <strong>implikasi praktis</strong> dari penelitian pengembangan bahan ajar fisika berbasis kearifan lokal adalah ....</p>`,
        opsi: [
          "'Penelitian ini memperkaya khazanah teori konstruktivisme Vygotsky dalam pembelajaran sains.'",
          "'Hasil penelitian ini membuktikan validitas rumus indeks bias cahaya pada medium zat cair.'",
          "'Guru fisika SMA dapat mengintegrasikan modul berbasis fenomena lokal ini sebagai alternatif sumber belajar kontekstual untuk meningkatkan literasi sains siswa.'",
          "'Penelitian selanjutnya disarankan menggunakan sampel yang lebih luas pada jenjang SMP.'",
          "'Uji reliabilitas instrumen menghasilkan koefisien Cronbach's Alpha sebesar 0,84.'"
        ],
        kunci: 2, // C
        pembahasanBenar: "Implikasi praktis menjelaskan manfaat terapan dan tindak lanjut nyata dari hasil penelitian bagi praktisi di lapangan (seperti guru fisika, siswa, atau sekolah) dalam meningkatkan kualitas pembelajaran sehari-hari.",
        alasanSalah: [
          "Pernyataan ini merupakan implikasi teoretis (pengayaan khazanah teori), bukan implikasi praktis pembelajaran.",
          "Pernyataan ini berkaitan dengan verifikasi konsep fisika murni, bukan implikasi praktis penggunaan bahan ajar di kelas.",
          "",
          "Pernyataan ini merupakan saran metodologis untuk peneliti selanjutnya, bukan implikasi praktis bagi guru/sekolah.",
          "Pernyataan ini merupakan laporan hasil uji reliabilitas instrumen penelitian."
        ]
      },
      {
        id: 49,
        topik: "Kesimpulan & Saran — Dasar Penyusunan Saran Penelitian Lanjutan",
        pertanyaan: `<p>Penyusunan saran untuk penelitian lanjutan pada bagian akhir skripsi pendidikan fisika sebaiknya didasarkan pada ....</p>`,
        opsi: [
          "Keinginan pribadi peneliti tanpa mempertimbangkan hasil yang telah dicapai",
          "Keterbatasan (limitations) dan ruang lingkup yang belum terjangkau dalam penelitian saat ini agar dapat disempurnakan oleh peneliti berikutnya",
          "Kritik terhadap kinerja guru pamong dan kepala sekolah tempat penelitian",
          "Jumlah anggaran dana yang dihabiskan selama proses pembuatan alat peraga",
          "Daftar mata kuliah yang belum ditempuh oleh mahasiswa peneliti"
        ],
        kunci: 1, // B
        pembahasanBenar: "Saran untuk penelitian lanjutan yang bermutu lahir secara logis dari keterbatasan studi (research limitations) dan ruang lingkup yang belum terjangkau pada penelitian saat ini (misalnya variabel moderator, cakupan materi fisika, durasi waktu, atau ukuran sampel) agar dapat disempurnakan oleh peneliti berikutnya.",
        alasanSalah: [
          "Saran ilmiah harus berpijak pada temuan dan evaluasi penelitian yang telah dilakukan, bukan keinginan subjektif tanpa dasar.",
          "",
          "Mengkritik personal guru pamong atau kepala sekolah tidak etis dan tidak relevan dengan pengembangan metodologi riset.",
          "Rincian biaya pembuatan alat peraga bukan dasar perumusan saran akademik penelitian lanjutan.",
          "Mata kuliah yang belum ditempuh peneliti merupakan urusan akademik personal, bukan ruang lingkup ilmiah penelitian."
        ]
      },
      {
        id: 50,
        topik: "Kesimpulan & Saran — Sikap Ilmiah terhadap Hasil Non-Signifikan",
        pertanyaan: `<p>Apabila hasil pengujian hipotesis dalam penelitian eksperimen pendidikan fisika menunjukkan nilai <strong>p = 0,412 (&gt; 0,05)</strong>, yang berarti perlakuan model pembelajaran tidak memberikan pengaruh yang signifikan terhadap hasil belajar siswa, tindakan yang harus dilakukan peneliti adalah ....</p>`,
        opsi: [
          "Mengganti jenis uji statistik secara paksa hingga ditemukan nilai p < 0,05 (p-hacking)",
          "Mengeliminasi skor siswa yang rendah di kelas eksperimen agar rata-ratanya naik",
          "Menerima H0 secara objektif, melaporkan hasil non-signifikan tersebut apa adanya, serta mengkaji secara kritis faktor penyebabnya di bagian pembahasan",
          "Mengubah rumusan masalah dari penelitian eksperimen menjadi studi literatur",
          "Menganggap penelitian batal dan tidak layak dipublikasikan di jurnal mana pun"
        ],
        kunci: 2, // C
        pembahasanBenar: "Dalam metodologi penelitian ilmiah, hasil tidak signifikan (menerima/gagal menolak H₀ karena p = 0,412 > 0,05) tetap merupakan temuan ilmiah yang sah dan bernilai. Peneliti wajib melaporkannya secara objektif tanpa manipulasi (p-hacking) serta mengkaji secara kritis penyebab metodologis maupun teoretisnya di bagian pembahasan.",
        alasanSalah: [
          "Memilih-milih uji statistik demi mengejar p < 0,05 (p-hacking) adalah pelanggaran integritas ilmiah.",
          "Menghapus data siswa bernilai rendah secara sepihak untuk mendongkrak mean merupakan pemalsuan/manipulasi data.",
          "",
          "Mengubah jenis dan rumusan masalah setelah data terkumpul menyalahi kejujuran rancangan penelitian.",
          "Temuan non-signifikan tetap layak dilaporkan dan dipublikasikan untuk mencegah bias publikasi (publication bias)."
        ]
      }
    ]
  }
};

// ============================================================================
// PAKET MATERI PDF: MateriV1 — Menampilkan File MateriV1.pdf Secara Langsung
// ============================================================================
daftarPaket.materi_v1 = {
  nama: "MateriV1",
  jenis: "pdf",
  filePdf: "MateriV1.pdf",
  jumlahHalaman: 20,
  namaUnduh: "Rangkuman_Lengkap_UAS_Metodologi_Penelitian.pdf",
  deskripsi: "Modul Rangkuman Lengkap Persiapan UAS Metodologi Penelitian (File PDF · 20 Halaman + Cheat Sheet)",
  daftarIsi: [
    { halaman: 1,  judul: "Peta Kisi-Kisi & Proporsi UAS (50 Soal)" },
    { halaman: 2,  judul: "Arti Nilai Sig. (p-value) & Aturan Emas" },
    { halaman: 3,  judul: "Sub-CPMK 1.1 · Mean, Median, Modus & SD" },
    { halaman: 5,  judul: "Sub-CPMK 1.1 · Histogram & Box-Plot" },
    { halaman: 6,  judul: "Sub-CPMK 1.2 · Uji Normalitas (SW vs K-S)" },
    { halaman: 7,  judul: "Sub-CPMK 1.3 · Homogenitas Levene & Linearitas" },
    { halaman: 9,  judul: "Sub-CPMK 2.1 · Ketiga Jenis Uji-t (t-Test)" },
    { halaman: 10, judul: "Sub-CPMK 2.2 · One-Way & Two-Way ANOVA" },
    { halaman: 12, judul: "Sub-CPMK 2.2 · Pemilihan Uji Post-Hoc" },
    { halaman: 13, judul: "Sub-CPMK 3.1 · Korelasi Pearson & Regresi" },
    { halaman: 15, judul: "Sub-CPMK 4.1 · Miles-Huberman & Kualitatif" },
    { halaman: 17, judul: "Sub-CPMK 5.1 · Penyajian Hasil vs Pembahasan" },
    { halaman: 18, judul: "Sub-CPMK 5.2 · Kesimpulan, Implikasi & Saran" },
    { halaman: 20, judul: "Cheat Sheet Kilat & 7 Jebakan UAS" }
  ],
  soal: []
};

// ============================================================================
// PAKET MATERI PDF: MateriV2 — Menampilkan File MateriV2.pdf Secara Langsung
// ============================================================================
daftarPaket.materi_v2 = {
  nama: "MateriV2",
  jenis: "pdf",
  filePdf: "MateriV2.pdf",
  jumlahHalaman: 18,
  namaUnduh: "Materi_UAS_Metopen_Lengkap_Kisi1-50.pdf",
  deskripsi: "Modul Belajar Lengkap Persiapan UAS Metodologi Penelitian Kisi 1–50 (File PDF · 18 Halaman + Cheat Sheet)",
  daftarIsi: [
    { halaman: 1,  judul: "Peta Cakupan & Kunci Emas Nilai Sig." },
    { halaman: 2,  judul: "Bab 1 · Mean, Modus & Median Data Tunggal" },
    { halaman: 3,  judul: "Bab 1 · Standar Deviasi & Pemilihan Grafik" },
    { halaman: 4,  judul: "Bab 1 · Kegunaan Boxplot (Diagram Kotak-Garis)" },
    { halaman: 5,  judul: "Bab 2 · Uji Normalitas (Shapiro-Wilk vs K-S)" },
    { halaman: 6,  judul: "Bab 2 · Homogenitas Levene & Linearitas" },
    { halaman: 8,  judul: "Bab 3 · Ketiga Jenis Uji-t & Jebakan Pretest" },
    { halaman: 9,  judul: "Bab 3 · One-Way & Two-Way ANOVA, Post-Hoc" },
    { halaman: 11, judul: "Bab 4 · Korelasi Pearson & Regresi Linear" },
    { halaman: 12, judul: "Bab 4 · Latihan Prediksi, R Square & Jebakan" },
    { halaman: 13, judul: "Bab 5 · Miles & Huberman (Coding, Tema, Matriks)" },
    { halaman: 14, judul: "Bab 5 · 5 Pendekatan Kualitatif Creswell" },
    { halaman: 15, judul: "Bab 6 · Results, Discussion & Standar APA" },
    { halaman: 16, judul: "Bab 6 · Kesimpulan, Implikasi, Saran & Null Result" },
    { halaman: 18, judul: "Bonus · Cheat Sheet Keputusan Statistik" }
  ],
  soal: []
};
