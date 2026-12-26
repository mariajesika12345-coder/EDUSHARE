
<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<title>Sertifikat Penghargaan</title>

<style>
@page {
    size: A4 landscape;
    margin: 0;
}

* {
    box-sizing: border-box;
}

html, body {
    margin: 0;
    padding: 0;
    width: 297mm;
    height: 210mm;
    font-family: "DejaVu Serif", serif;
    color: #102b55;
}

.page {
    position: relative;
    width: 297mm;
    height: 210mm;
    overflow: hidden;
    background: #ffffff;
}

/* Bingkai sudut navy dan emas */
.corner {
    position: absolute;
    width: 0;
    height: 0;
    z-index: 1;
}

/* Kiri atas */
.tl.navy {
    top: 0;
    left: 0;
    border-top: 65mm solid #102b55;
    border-right: 65mm solid transparent;
}

.tl.gold {
    top: 0;
    left: 0;
    border-top: 52mm solid #d4ad50;
    border-right: 52mm solid transparent;
}

.tl.white {
    top: 0;
    left: 0;
    border-top: 47mm solid #ffffff;
    border-right: 47mm solid transparent;
}

/* Kanan atas */
.tr.navy {
    top: 0;
    right: 0;
    border-top: 65mm solid #102b55;
    border-left: 65mm solid transparent;
}

.tr.gold {
    top: 0;
    right: 0;
    border-top: 52mm solid #d4ad50;
    border-left: 52mm solid transparent;
}

.tr.white {
    top: 0;
    right: 0;
    border-top: 47mm solid #ffffff;
    border-left: 47mm solid transparent;
}

/* Kiri bawah */
.bl.navy {
    bottom: 0;
    left: 0;
    border-bottom: 65mm solid #102b55;
    border-right: 65mm solid transparent;
}

.bl.gold {
    bottom: 0;
    left: 0;
    border-bottom: 52mm solid #d4ad50;
    border-right: 52mm solid transparent;
}

.bl.white {
    bottom: 0;
    left: 0;
    border-bottom: 47mm solid #ffffff;
    border-right: 47mm solid transparent;
}

/* Kanan bawah */
.br.navy {
    bottom: 0;
    right: 0;
    border-bottom: 65mm solid #102b55;
    border-left: 65mm solid transparent;
}

.br.gold {
    bottom: 0;
    right: 0;
    border-bottom: 52mm solid #d4ad50;
    border-left: 52mm solid transparent;
}

.br.white {
    bottom: 0;
    right: 0;
    border-bottom: 47mm solid #ffffff;
    border-left: 47mm solid transparent;
}

/* Konten utama */
.content {
    position: absolute;
    top: 0;
    left: 0;
    width: 297mm;
    height: 210mm;
    text-align: center;
    z-index: 2;
}

/* Judul */
.title {
    position: absolute;
    top: 22mm;
    width: 100%;
    font-size: 39pt;
    font-weight: bold;
    letter-spacing: 2px;
    color: #102b55;
}

.subtitle {
    position: absolute;
    top: 49mm;
    width: 100%;
    font-size: 15pt;
    letter-spacing: 7px;
    color: #102b55;
}

.title-line {
    position: absolute;
    top: 63mm;
    left: 83mm;
    width: 131mm;
    height: 1.2px;
    background: #c9a348;
}

.diamond {
    position: absolute;
    top: 61.5mm;
    left: 147mm;
    width: 5mm;
    height: 5mm;
    background: #c9a348;
    transform: rotate(45deg);
}

/* Nama penerima */
.given {
    position: absolute;
    top: 69mm;
    width: 100%;
    font-size: 15pt;
}

.recipient {
    position: absolute;
    top: 77mm;
    left: 18mm;
    width: 261mm;
    font-size: 34pt;
    font-weight: bold;
    font-style: italic;
    color: #102b55;
    overflow-wrap: break-word;
}

/* Keterangan peserta */
.as {
    position: absolute;
    top: 101mm;
    width: 100%;
    font-size: 15pt;
}

.badge-peserta {
    position: absolute;
    top: 109mm;
    left: 113mm;
    width: 71mm;
    height: 13mm;
    line-height: 12mm;
    border: 2px solid #c9a348;
    border-radius: 20px;
    background: #102b55;
    color: #ffffff;
    font-size: 16pt;
    font-weight: bold;
    letter-spacing: 2px;
}

/* Keterangan pelatihan */
.description {
    position: absolute;
    top: 128mm;
    left: 23mm;
    width: 251mm;
    font-size: 12pt;
    line-height: 1.5;
}

.training {
    font-weight: bold;
    overflow-wrap: break-word;
}

/* Tanggal */
.date {
    position: absolute;
    top: 141mm;
    width: 100%;
    font-size: 10pt;
}

/* Pita medali */
.ribbon {
    position: absolute;
    top: 174mm;
    width: 8mm;
    height: 15mm;
    background: #173b70;
    border: 1px solid #c69b43;
    z-index: 2;
}

.ribbon.left {
    left: 139mm;
}

.ribbon.right {
    left: 150mm;
}

/* Medali penghargaan */
.medal {
    position: absolute;
    top: 153mm;
    left: 136mm;
    width: 25mm;
    height: 25mm;
    border-radius: 50%;
    border: 3px solid #d4ad50;
    background: #c69b43;
    box-shadow:
        inset 0 0 0 2px #f4df9f,
        0 2px 4px rgba(0, 0, 0, 0.15);
    text-align: center;
    line-height: 19mm;
    font-family: "DejaVu Sans", sans-serif;
    font-size: 25pt;
    color: #fff4c8;
    z-index: 3;
}

/* Tanda tangan */
.signature-line {
    position: absolute;
    top: 164mm;
    width: 75mm;
    border-top: 1.5px solid #c9a348;
}

.signature-left-line {
    left: 45mm;
}

.signature-right-line {
    right: 45mm;
}

.signature {
    position: absolute;
    top: 181mm;
    width: 100mm;
    text-align: center;
}

.signature.left {
    left: 19mm;
}

.signature.right {
    right: 19mm;
}

.sign-role {
    font-size: 9pt;
    font-weight: bold;
    line-height: 1.5;
}

</style>
</head>

<body>
<div class="page">

    <!-- Sudut kiri atas -->
    <div class="corner tl navy"></div>
    <div class="corner tl gold"></div>
    <div class="corner tl white"></div>

    <!-- Sudut kanan atas -->
    <div class="corner tr navy"></div>
    <div class="corner tr gold"></div>
    <div class="corner tr white"></div>

    <!-- Sudut kiri bawah -->
    <div class="corner bl navy"></div>
    <div class="corner bl gold"></div>
    <div class="corner bl white"></div>

    <!-- Sudut kanan bawah -->
    <div class="corner br navy"></div>
    <div class="corner br gold"></div>
    <div class="corner br white"></div>

    <div class="content">

        <!-- Judul sertifikat -->
        <div class="title">SERTIFIKAT</div>

        <div class="subtitle">
            P E N G H A R G A A N
        </div>

        <div class="title-line"></div>
        <div class="diamond"></div>

        <!-- Identitas peserta -->
        <div class="given">Diberikan kepada:</div>

        <div class="recipient">
            {{ $sertifikat->nama_peserta }}
        </div>

        <div class="as">Sebagai</div>

        <div class="badge-peserta">
            PESERTA
        </div>

        <!-- Informasi pelatihan -->
        <div class="description">
            Atas partisipasi dalam kegiatan pelatihan
            <span class="training">
                {{ $sertifikat->judul_pelatihan }}
            </span>
        </div>

        <!-- Tanggal penerbitan -->
        <div class="date">
            Diterbitkan pada
            {{ \Carbon\Carbon::parse($sertifikat->tanggal_terbit)->translatedFormat('d F Y') }}
        </div>

        <!-- Medali penghargaan -->
        <div class="ribbon left"></div>
        <div class="ribbon right"></div>
        <div class="medal">★</div>

        <!-- Tanda tangan Kepala SMKN 1 Batam -->
        <div class="signature-line signature-left-line"></div>

        <div class="signature left">
            <div class="sign-role">
                Kepala SMKN 1 Batam
            </div>
        </div>

        <!-- Tanda tangan Ketua Pelaksana -->
        <div class="signature-line signature-right-line"></div>

        <div class="signature right">
            <div class="sign-role">
                Ketua Pelaksana
            </div>
        </div>

    </div>
</div>
</body>
</html>
