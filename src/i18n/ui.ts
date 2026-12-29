import type { Locale } from './config';

/**
 * UI dictionary — every user-facing string that is not authored content.
 * Keys are flat, dot-namespaced strings consumed through `useTranslations()`.
 * `{placeholder}` tokens are interpolated at call time.
 */
export const ui = {
  en: {
    // --- Header / navigation ------------------------------------------------
    'nav.about': 'About',
    'nav.writing': 'Writing',
    'nav.projects': 'Projects',
    'nav.talks': 'Talks',
    'nav.archive': 'Archive',
    'nav.langLabel': 'Language switcher',
    'nav.mainLabel': 'Main navigation',

    // --- Home (profile) -----------------------------------------------------
    'home.eyebrow':
      'Senior IT Specialist · Data & Software Engineering · Lecturer',
    'home.greeting': "Hello, I'm",
    'home.bio':
      'Senior IT Specialist and lecturer focusing on data engineering, software architecture, and applied research in Ontology, Knowledge Graphs, and Large Language Model applications.',
    'home.portraitAlt': 'Portrait of Eko Teguh Widodo',
    'home.writingHeading': 'Writing',
    'home.projectsHeading': 'Projects & Research',
    'home.talksHeading': 'Talks',
    'home.filterAll': 'All',
    'home.filterLabel': 'Filter writing topics',
    'home.viewAllWriting': 'View all writing →',
    'home.viewAllProjects': 'View all projects →',
    'home.viewAllTalks': 'View all talks →',
    'home.empty': 'No entries published yet.',

    // --- 404 ----------------------------------------------------------------
    'notFound.title': 'Page not found',
    'notFound.description':
      'The page you are looking for does not exist or has moved.',
    'notFound.home': 'Return home',
    'notFound.archive': 'Browse archive',

    // --- Archive ------------------------------------------------------------
    'archive.backProfile': '← Back to Profile',
    'archive.eyebrow': 'INDEX',
    'archive.title': 'Archive',
    'archive.subtitle':
      'Complete chronological index of writing, projects, and talks.',
    'archive.tabAll': 'All',
    'archive.tabWriting': 'Writing',
    'archive.tabProjects': 'Projects',
    'archive.tabTalks': 'Talks',
    'archive.searchLabel': 'Search archive',
    'archive.searchPlaceholder': 'Search title, topic, or summary…',
    'archive.yearLabel': 'Filter by year',
    'archive.yearAll': 'All Years',
    'archive.noResults':
      'No matching entries found. Try clearing your search or changing the year filter.',
    'archive.filterLabel': 'Filter archive by category',

    // --- Actions ------------------------------------------------------------
    'action.read': 'Read ↗',
    'action.slides': 'Slides ↗',
    'action.repo': 'Repository ↗',
    'action.open': 'Open ↗',
    'action.backProfile': '← Back to Profile',

    // --- Content kinds (meta labels) ----------------------------------------
    'kind.writing': 'Writing',
    'kind.project': 'Project',
    'kind.research': 'Research',
    'kind.talk': 'Talk',

    // --- Pagination ---------------------------------------------------------
    'pagination.showing': 'Showing {from}–{to} of {total}',
    'pagination.prev': '← Previous',
    'pagination.next': 'Next →',

    // --- Footer -------------------------------------------------------------
    'footer.location': 'Indonesia',

    // --- Writing detail -----------------------------------------------------
    'writing.backProfile': '← Back to Profile',
    'writing.minutes': 'min read',
    'writing.tagsHeading': 'Topics',
    'writing.relatedHeading': 'Related writing',
    'writing.prev': '← Previous',
    'writing.next': 'Next →',
    'writing.seriesHeading': 'Series',

    // --- Project detail -----------------------------------------------------
    'project.backProfile': '← Back to Profile',
    'project.role': 'Role',
    'project.stack': 'Tech Stack',
    'project.status': 'Status',
    'project.status.completed': 'Completed',
    'project.status.in-progress': 'In Progress',
    'project.status.archived': 'Archived',
    'project.copyCitation': 'Copy Citation',
    'project.copied': 'Citation Copied ✓',
    'project.year': 'Year',
    'project.readNotes': 'Read Architecture Notes ↓',

    // --- Talk detail --------------------------------------------------------
    'talk.backProfile': '← Back to Profile',
    'talk.event': 'Event',
    'talk.host': 'Host',
    'talk.date': 'Date',
    'talk.format': 'Format',
    'talk.location': 'Location',
    'talk.materials': 'Materials',
    'talk.materialsEmpty': 'Session materials are not published yet.',
    'talk.copyLink': 'Copy Link',
    'talk.copied': 'Link Copied ✓',
    'talk.readOutline': 'Read Session Outline ↓',
    'talk.share': 'Share & Discuss',
    'talk.presentationDeck': 'Presentation Deck',
    'talk.recording': 'Recording',
    'talk.watch': 'Watch Recording ↗'
  },

  id: {
    // --- Header / navigation ------------------------------------------------
    'nav.about': 'Tentang',
    'nav.writing': 'Tulisan',
    'nav.projects': 'Proyek',
    'nav.talks': 'Sesi',
    'nav.archive': 'Arsip',
    'nav.langLabel': 'Pengalih bahasa',
    'nav.mainLabel': 'Navigasi utama',

    // --- Home (profile) -----------------------------------------------------
    'home.eyebrow':
      'Senior IT Specialist · Rekayasa Data & Perangkat Lunak · Dosen',
    'home.greeting': 'Halo, saya',
    'home.bio':
      'Senior IT Specialist dan dosen yang berfokus pada rekayasa data, arsitektur perangkat lunak, serta riset terapan di bidang Ontologi, Knowledge Graph, dan aplikasi Large Language Model.',
    'home.portraitAlt': 'Potret Eko Teguh Widodo',
    'home.writingHeading': 'Tulisan',
    'home.projectsHeading': 'Proyek & Riset',
    'home.talksHeading': 'Sesi & Kuliah Tamu',
    'home.filterAll': 'Semua',
    'home.filterLabel': 'Saring topik tulisan',
    'home.viewAllWriting': 'Lihat semua tulisan →',
    'home.viewAllProjects': 'Lihat semua proyek →',
    'home.viewAllTalks': 'Lihat semua sesi →',
    'home.empty': 'Belum ada konten yang dipublikasikan.',

    // --- 404 ----------------------------------------------------------------
    'notFound.title': 'Halaman tidak ditemukan',
    'notFound.description':
      'Halaman yang Anda cari tidak ada atau telah dipindahkan.',
    'notFound.home': 'Kembali ke beranda',
    'notFound.archive': 'Lihat arsip',

    // --- Archive ------------------------------------------------------------
    'archive.backProfile': '← Kembali ke Profil',
    'archive.eyebrow': 'INDEKS',
    'archive.title': 'Arsip',
    'archive.subtitle':
      'Indeks kronologis lengkap tulisan, proyek, dan sesi.',
    'archive.tabAll': 'Semua',
    'archive.tabWriting': 'Tulisan',
    'archive.tabProjects': 'Proyek',
    'archive.tabTalks': 'Sesi',
    'archive.searchLabel': 'Cari arsip',
    'archive.searchPlaceholder': 'Cari judul, topik, atau ringkasan…',
    'archive.yearLabel': 'Saring berdasarkan tahun',
    'archive.yearAll': 'Semua Tahun',
    'archive.noResults':
      'Tidak ada entri yang cocok. Coba hapus pencarian atau ubah filter tahun.',
    'archive.filterLabel': 'Saring arsip berdasarkan kategori',

    // --- Actions ------------------------------------------------------------
    'action.read': 'Baca ↗',
    'action.slides': 'Salindia ↗',
    'action.repo': 'Repositori ↗',
    'action.open': 'Buka ↗',
    'action.backProfile': '← Kembali ke Profil',

    // --- Content kinds (meta labels) ----------------------------------------
    'kind.writing': 'Tulisan',
    'kind.project': 'Proyek',
    'kind.research': 'Riset',
    'kind.talk': 'Sesi',

    // --- Pagination ---------------------------------------------------------
    'pagination.showing': 'Menampilkan {from}–{to} dari {total}',
    'pagination.prev': '← Sebelumnya',
    'pagination.next': 'Berikutnya →',

    // --- Footer -------------------------------------------------------------
    'footer.location': 'Indonesia',

    // --- Writing detail -----------------------------------------------------
    'writing.backProfile': '← Kembali ke Profil',
    'writing.minutes': 'menit baca',
    'writing.tagsHeading': 'Topik',
    'writing.relatedHeading': 'Tulisan terkait',
    'writing.prev': '← Sebelumnya',
    'writing.next': 'Berikutnya →',
    'writing.seriesHeading': 'Seri',

    // --- Project detail -----------------------------------------------------
    'project.backProfile': '← Kembali ke Profil',
    'project.role': 'Peran',
    'project.stack': 'Teknologi',
    'project.status': 'Status',
    'project.status.completed': 'Selesai',
    'project.status.in-progress': 'Dalam Pengerjaan',
    'project.status.archived': 'Diarsipkan',
    'project.copyCitation': 'Salin Sitasi',
    'project.copied': 'Sitasi Disalin ✓',
    'project.year': 'Tahun',
    'project.readNotes': 'Baca Catatan Arsitektur ↓',

    // --- Talk detail --------------------------------------------------------
    'talk.backProfile': '← Kembali ke Profil',
    'talk.event': 'Acara',
    'talk.host': 'Penyelenggara',
    'talk.date': 'Tanggal',
    'talk.format': 'Format',
    'talk.location': 'Lokasi',
    'talk.materials': 'Materi',
    'talk.materialsEmpty': 'Materi sesi belum dipublikasikan.',
    'talk.copyLink': 'Salin Tautan',
    'talk.copied': 'Tautan Disalin ✓',
    'talk.readOutline': 'Baca Kerangka Sesi ↓',
    'talk.share': 'Bagikan & Diskusi',
    'talk.presentationDeck': 'Salindia Presentasi',
    'talk.recording': 'Rekaman',
    'talk.watch': 'Tonton Rekaman ↗'
  }
} as const satisfies Record<Locale, Record<string, string>>;

export type UIKey = keyof (typeof ui)['en'];
