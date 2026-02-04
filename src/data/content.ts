import { IconType } from "react-icons"
import {
  FaMapMarkerAlt,
  FaBook,
  FaLanguage,
  FaGamepad,
  FaUniversity,
  FaSkiing,
  FaBuilding,
  FaTools,
  FaGithub,
  FaLinkedin,
  FaGoodreads,
  FaEnvelope,
  FaWhatsapp,
  FaInstagram,
  FaReddit,
  FaDribbble,
  FaYoutube,
  FaStackOverflow,
} from "react-icons/fa"
import { FaBluesky, FaXTwitter } from "react-icons/fa6"

/**
 * Configuration for the home page intro section
 */
export const homeIntroConfig = {
  /**
   * Your full name (used in breadcrumbs, footer, and other places)
   */
  name: "Gaspoll Management Center",

  /**
   * Your short/first name (optional - used in "Hi, I'm..." greeting)
   * If not provided, the full name will be used
   */
  shortName: "Gaspoll",

  /**
   * Introduction paragraphs (can be multiple)
   */
  introParagraphs: [
    "PT Gaspoll Management Center adalah perusahaan yang bergerak di bidang kuliner dan sedang berkembang pesat di wilayah Yogyakarta.",
    "Kami mengelola berbagai unit bisnis kuliner dan menyediakan layanan manajemen gudang, operasional shift, serta dukungan administrasi. Perusahaan aktif membuka kesempatan kerja bagi masyarakat lokal, khususnya anak muda, untuk posisi operasional dan administrasi.",
    "Alamat kantor: Jl. Perumnas Mundusaren, Caturtunggal, Depok, Sleman, Daerah Istimewa Yogyakarta. Untuk informasi lebih lanjut hubungi email atau WhatsApp kami.",
  ],

  /**
   * Quick facts displayed as chips below your introduction
   * Fill in the fields below. Leave empty ("") to hide a fact.
   */
  facts: {
    company: "PT Gaspoll Management Center",
    education: "",
    location:
      "Jl. Perumnas Mundusaren, Caturtunggal, Depok, Sleman, DIY, Yogyakarta",
    languages: "Bahasa Indonesia",
    role: "Manajemen Kuliner",
  },

  /**
   * Additional custom facts to display below the predefined ones.
   * Add any extra facts you want to display with their icons.
   * You must use an icon from react-icons and provide its label.
   */
  additionalFacts: [
    { icon: FaBuilding, label: "Manajemen Gudang (mis. Sambel Colek)" },
    { icon: FaTools, label: "Sistem Kerja: 3 Shift (mulai 02.00 WIB)" },
    { icon: FaUniversity, label: "Rekrutmen Aktif: Kru Gudang, Staff Admin, Pengadaan" },
  ] as Array<{ icon: IconType; label: string }>,

  /**
   * Number of work items to show in the preview sections on the home page.
   * Note that the actual number shown may be less if there aren't enough items.
   * If the actual number of items is larger than this, a "View All" link will be displayed.
   * This number must be a number greater than zero.
   */
  workItemsToShow: 3,

  /**
   * Number of projects to show in the preview sections on the home page.
   * Note that the actual number shown may be less if there aren't enough items.
   * If the actual number of items is larger than this, a "View All" link will be displayed.
   * This number must be a number greater than zero. We recommend keeping it low and
   * having a multiple of 2 for better grid layout (e.g., 2 or 4).
   */
  projectsToShow: 4,

  /**
   * Number of blog posts and projects to show in the preview sections on the home page.
   * Note that the actual number shown may be less if there aren't enough items.
   * If the actual number of items is larger than this, a "View All" link will be displayed.
   * This number must be a number greater than zero. We recommend keeping it low (=3) and
   * having a multiple of 3 for better grid layout.
   */
  blogPostsToShow: 3,

  /**
   * Detailed company profile data for PT Gaspoll Management Center
   * This is used by the home page to render company-specific information.
   */
  companyProfile: {
    identity: "PT Gaspoll Management Center adalah perusahaan manajemen aset kuliner (F&B Management) yang berbasis di Sleman, Yogyakarta. Bertindak sebagai dapur pusat dan otak manajemen bagi jaringan kuliner yang menyasar segmen mahasiswa dan masyarakat umum.",
    address: "Jl. Perumnas, Mundusaren, Caturtunggal, Depok, Sleman, DIY (di belakang Plaza Ambarrukmo, area Seturan-Kledokan)",
    functions: [
      "Administrasi terpusat",
      "Gudang logistik",
      "Central Kitchen (produksi bumbu dan bahan baku utama)",
    ],
    vision: "Ekspansi cepat dengan model gerai biaya rendah (low-cost) namun volume penjualan tinggi.",
    brands: [
      {
        name: "Sambel Colek",
        desc: "Brand utama, paket nasi ayam/telur mulai Rp3.000. >7 cabang, banyak beroperasi 24 jam.",
      },
      {
        name: "Zona Seafood Jogja",
        desc: "Unit khusus hidangan laut, harga per kilo atau paket hemat yang kompetitif.",
      },
      {
        name: "Zona Es Coklat",
        desc: "Lini minuman pendamping yang sering digabungkan dengan Sambel Colek untuk meningkatkan average check.",
      },
    ],
    operations: {
      shifts: [
        {
          name: "Shift 1 (Dini Hari - Logistik)",
          hours: "02.00 – 11.00 WIB",
          notes: "Kru gudang menyiapkan bahan baku segar untuk didistribusikan sebelum jam buka.",
        },
        {
          name: "Shift 2 (Pagi-Siang)",
          hours: "05.00 – 14.00 WIB atau 10.00 – 18.00 WIB",
          notes: "Fokus administrasi, pengadaan bahan baku dari supplier, dan operasional kantor.",
        },
        {
          name: "Shift 3 (Sore-Malam)",
          hours: "15.00 – 00.00 WIB atau 18.00 – 02.00 WIB",
          notes: "Pengawasan outlet dan rekonsiliasi data penjualan harian.",
        },
      ],
    },
    recruitment: {
      positions: [
        {
          title: "Staff Admin (GMO)",
          requirements: "Wanita 18-27 th, SMA/SMK, menguasai Ms. Office (Excel)",
        },
        {
          title: "Staff Pengadaan (Purchasing)",
          requirements: "Bertanggung jawab mencari vendor termurah dengan kualitas terbaik",
        },
        {
          title: "Kru Gudang / Packing",
          requirements: "Pria (max 35 th), fisik kuat, bersedia bekerja shift dini hari",
        },
      ],
      salaryEstimate: "Mengikuti standar UMK Sleman (sekitar Rp2,3jt - Rp2,5jt untuk entry level) + bonus kehadiran, uang makan, lembur",
      contact: {
        whatsapp: "https://wa.me/6281703055758",
        phone: "0817-0305-5758",
        email: "gaspollmanagementcenter@gmail.com",
      },
    },
    vendors: {
      needs: [
        "Ayam potong",
        "Telur ayam",
        "Aneka cabai",
        "Minyak goreng",
        "Kemasan (packaging) ramah lingkungan",
      ],
      procedure: "Supplier mengirim surat penawaran harga (quotation) ke bagian pengadaan via email.",
      marketComparison: "Bersaing dengan vendor besar seperti Rumah Potong Ayam (RPA) lokal untuk menjaga harga jual tetap kompetitif.",
    },
    locations: [
      "Seturan / Kledokan (pusat keramaian mahasiswa)",
      "Jakal (KM 14, dekat UII)",
      "Nusa Indah (area perumahan dan kos)",
      "Karanggayam (dekat UNY/UGM)",
    ],
  },
}

/**
 * Configuration for pagination settings within the site.
 */
export const paginationConfig = {
  /**
   * Number of blog posts to show per page for "/blog" and "/blog?page=n" routes.
   * This number must be a number greater than zero.
   */
  blogPostsPerPage: 5,

  /**
   * Number of work items to show per page for "/work" and "/work?page=n" routes.
   * This number must be a number greater than zero.
   */
  workItemsPerPage: 6,

  /**
   * Number of projects to show per page for "/projects" and "/projects?page=n" routes.
   * This number must be a number greater than zero.
   */
  projectsPerPage: 6,
}

/**
 * Configuration for the footer
 */
export const footerConfig = {
  /**
   * Name displayed in the copyright notice
   */
  copyrightName: "PT Gaspoll Management Center",

  /**
   * Show version and attribution section
   * For a company site, hide the template attribution by default.
   */
  showVersionAndAttribution: false,

  /**
   * Social media links
   * Simply add your URLs below. Leave empty ("") to hide a social link.
   */
  socialLinks: {
    github: "",
    linkedin: "",
    goodreads: "",
    instagram: "",
    twitter: "",
    reddit: "",
    dribbble: "",
    youtube: "",
    bluesky: "",
    stackoverflow: "",
    email: "gaspollmanagementcenter@gmail.com",
    whatsapp: "https://wa.me/6281703055758",
  },
}

// USERS DO NOT NEED TO MODIFY BELOW THIS LINE
// YOU CAN, HOWEVER, EXTEND THE ICON MAPS IF NEEDED

/**
 * Internal mapping of predefined fact categories to their icons
 * This is used internally by the HomeContent component - users don't need to modify this
 */
export const factIconMap: Record<keyof typeof homeIntroConfig.facts, IconType> = {
  company: FaBuilding,
  education: FaUniversity,
  location: FaMapMarkerAlt,
  languages: FaLanguage,
  role: FaTools,
}

/**
 * Internal mapping of social platforms to their icons and labels
 * This is used internally by the Footer component - users don't need to modify this
 */
export const socialIconMap: Record<
  keyof typeof footerConfig.socialLinks,
  { icon: IconType; label: string }
> = {
  github: { icon: FaGithub, label: "GitHub" },
  linkedin: { icon: FaLinkedin, label: "LinkedIn" },
  goodreads: { icon: FaGoodreads, label: "GoodReads" },
  instagram: { icon: FaInstagram, label: "Instagram" },
  twitter: { icon: FaXTwitter, label: "X" },
  reddit: { icon: FaReddit, label: "Reddit" },
  dribbble: { icon: FaDribbble, label: "Dribbble" },
  youtube: { icon: FaYoutube, label: "YouTube" },
  bluesky: { icon: FaBluesky, label: "Bluesky" },
  stackoverflow: { icon: FaStackOverflow, label: "Stack Overflow" },
  email: { icon: FaEnvelope, label: "Email" },
  whatsapp: { icon: FaWhatsapp, label: "WhatsApp" },
}
