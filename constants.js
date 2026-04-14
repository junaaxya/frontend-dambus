export const C = {
  bg:        "#F5F0E8",
  dark:      "#2C1A0E",
  brown:     "#3D2B1A",
  brownMid:  "#5C3D1E",
  gold:      "#C8A96E",
  goldLight: "#D4B87A",
  cream:     "#FAF7F2",
  white:     "#FFFFFF",
  cardBg:    "#2C1F14",
  cardBgAlt: "#3A2515",
  border:    "#E8DCC8",
  text:      "#3D2B1A",
  textMuted: "#7A6552",
  textLight: "#A89070",
  red:       "#C0392B",
  tag:       "#C84B31",
};

export const globalCss = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'DM Sans',sans-serif;background:#F5F0E8;color:#3D2B1A}
  a{text-decoration:none;color:inherit}
  button{cursor:pointer;font-family:'DM Sans',sans-serif}

  .btn-primary{
    display:inline-flex;align-items:center;gap:8px;
    background:#3D2B1A;color:#fff;border:none;
    padding:12px 28px;border-radius:4px;font-size:14px;font-weight:500;
    letter-spacing:.5px;transition:all .2s;
  }
  .btn-primary:hover{background:#5C3D1E;transform:translateY(-1px)}

  .btn-outline{
    display:inline-flex;align-items:center;gap:8px;
    background:transparent;color:#3D2B1A;
    border:1.5px solid #3D2B1A;
    padding:11px 28px;border-radius:4px;font-size:14px;font-weight:500;
    letter-spacing:.5px;transition:all .2s;
  }
  .btn-outline:hover{background:#3D2B1A;color:#fff}

  .section-label{
    display:flex;align-items:center;gap:10px;
    font-size:11px;font-weight:600;letter-spacing:2px;
    color:#7A6552;text-transform:uppercase;margin-bottom:16px;
  }
  .section-label::before{content:'';display:block;width:32px;height:1.5px;background:#C8A96E;}

  .card-dark{
    background:#2C1F14;border-radius:8px;overflow:hidden;
    transition:transform .2s,box-shadow .2s;
  }
  .card-dark:hover{transform:translateY(-4px);box-shadow:0 16px 40px rgba(0,0,0,.3)}

  .nav-link{
    font-size:13px;font-weight:500;letter-spacing:.5px;color:#3D2B1A;
    padding:6px 14px;border-radius:20px;transition:all .2s;border:none;background:none;
  }
  .nav-link:hover{color:#C8A96E}
  .nav-link.active{background:#3D2B1A;color:#fff}

  .breadcrumb{display:flex;align-items:center;gap:8px;font-size:12px;color:#7A6552;}

  .mobile-menu-btn { display: none; }

  @media(max-width:768px){
    .grid-2{grid-template-columns:1fr!important}
    .grid-3{grid-template-columns:1fr!important}
    .hero-split{flex-direction:column!important}
    .hero-split > div:first-child{flex:unset!important;width:100%!important}
    .nav-desktop{display:none!important}
    .mobile-menu-btn{display:block!important}
  }

  @media(max-width:480px){
    .nav-desktop{display:none!important}
    .mobile-menu-btn{display: none}
  }
`;

export const IRAMA_DATA = [
  {num:"01",title:"Abu Samah",tag:"Semua Irama",
   desc:"Abu Samah merupakan salah satu irama paling tua dalam repertoar Dambus, dianamal menujuk kepada figur leluhur yang dipercaya sebagai pencipta atau pemopulasinya di kalangan masyarakat Bangka. Pola irama ini mencerminkan filosofi ketenangan dan kebijaksanaan spiritual komunitas Melayu tradisional."},
  {num:"02",title:"Ayun Kecupus",tag:"Semua Irama",
   desc:"Ayun Kecupus adalah irama yang secara harfiah mencerminkan gerak ayunan lembut — kecupus dalam dialek Melayu Bangka merujuk kepada gerakan berayun yang ritmis dan berirama. Irama ini diperkirakan berasal dari tradisi menelusukan anak."},
  {num:"03",title:"Burung Pucung",tag:"Semua Irama",
   desc:"Burung Pucung mengambil inspirasi dari suara dan gerak elok burung pucung — sejenis burung hutan endemik Bangka yang memiliki kicauan khas berirama. Komposisi irama ini memperlihatkan kecahlian tinggi seorang penggambus dalam menirukan pola melodi."},
  {num:"04",title:"Dambus Ayun Anak",tag:"Irama Pesisir",
   desc:"Dambus Ayun Anak adalah irama yang secara eksplisit difungsikan sebagai pengiring upacara pengayunan bayi, sebuah tradisi keluarga Melayu yang sarat makna spiritual dan sosial."},
  {num:"05",title:"Abu Gemuruh Ombak",tag:"Irama Pesisir",
   desc:"Gemuruh Ombak adalah manifestasi musikal paling dramatis dari hubungan manusia Bangka dengan laut. Pola irama ini secara langsung menggambarkan kepada suara gemuruh ombak besar yang menghanturkan komunitas nelayan."},
  {num:"06",title:"Petik Dambus Awal",tag:"Irama Upacara",
   desc:"Petik Dambus Awal berfungsi sebagai irama pembuka (intro piece) yang secara tradisional dimainkan oleh penggambus sebelum memulai repertoar utamanya — sebuah konvensi pertunjukan yang menandai bahwa sebuah pertunjukan resmi akan dimulai."},
  {num:"07",title:"Senandung Rindu",tag:"Irama Pesisir",
   desc:"Senandung Rindu adalah irama satu irama paling emosional dalam konteks Dambus, dirancang untuk mengekspresikan rasa rindu mendalam seseorang terhadap kampung halaman yang ditinggalkan."},
  {num:"08",title:"Serimbang Burung",tag:"Irama Pesisir",
   desc:"Serimbang Burung adalah irama yang terinspirasi dari keseimbangan gerakan sekelompok burung yang terbang bersama dalam formasi yang harmonis. Irama ini memiliki dua melodi yang saling bersilangan."},
  {num:"09",title:"Sirep Malem",tag:"Irama Tari",
   desc:"Sirep Malem — dari kata sirep yang berarti hening dan tidur dalam dialek Melayu Bangka — adalah irama meditatif yang lazim dimainkan pada malam hari sebagai pengiring kesunyian dan introspeksi batin."},
  {num:"10",title:"Tari Kedidi",tag:"Irama Tari",
   desc:"Tari Kedidi adalah irama yang secara fungsional difungsikan sebagai pengiring tari kedidi — sebuah tarian terinspirasi dari formasi gerakan burung kedidi yang menampilkan seluruh keindahan irama Dambus."},
  {num:"11",title:"Aliyun",tag:"Irama Upacara",
   desc:"Aliyun adalah irama sakral dalam tradisi Dambus yang sering dikaitkan dengan prosesi keagamaan dan ritual adat masyarakat Melayu Bangka Belitung. Pola melodinya mencerminkan nuansa spiritual yang dalam."},
  {num:"12",title:"Altu",tag:"Irama Upacara",
   desc:"Altu merupakan irama khas Dambus yang memiliki tempo dan pola ritmis yang unik. Irama ini diwariskan secara turun-temurun sebagai bagian dari repertoar tradisional penggambus Bangka Belitung."},
  {num:"13",title:"Iding-Iding",tag:"Irama Tari",
   desc:"Iding-Iding adalah irama yang riang dan bersemangat, sering dimainkan dalam konteks hiburan rakyat dan perayaan adat. Nama irama ini merujuk pada gerakan berputar yang menjadi ciri khas tarian pengiringnya."},
  {num:"14",title:"Mak Genjol",tag:"Irama Tari",
   desc:"Mak Genjol adalah irama Dambus yang memiliki karakter energik dan dinamis. Irama ini secara tradisional mengiringi tarian rakyat yang menampilkan gerakan-gerakan lincah para penari dalam upacara adat."},
  {num:"15",title:"Mak Inang",tag:"Irama Pesisir",
   desc:"Mak Inang adalah salah satu irama paling dikenal dalam tradisi Melayu Bangka Belitung. Irama ini mencerminkan kelembutan dan kasih sayang, sering dikaitkan dengan sosok ibu dalam budaya Melayu."},
  {num:"16",title:"Ngayun Anak",tag:"Irama Pesisir",
   desc:"Ngayun Anak adalah irama pengantar tidur yang lembut dan meditatif. Dimainkan untuk mengiringi ritual mengayun bayi, irama ini mengandung doa dan harapan orang tua kepada sang anak."},
  {num:"17",title:"Timang Burung Pucay",tag:"Irama Pesisir",
   desc:"Timang Burung Pucay adalah irama yang terinspirasi dari keindahan burung pucay khas Bangka Belitung. Pola melodinya menggambarkan kebebasan dan keindahan alam kepulauan yang kaya biodiversitas."},
];
