export type CourseStatus = "free" | "premium";

export type LessonSection = {
  id: string;
  title: string;
  duration: string;
  description: string;
  pdfUrl: string;
  videoUrl: string;
};

export type CourseChapter = {
  title: string;
  sections: LessonSection[];
};

export type Course = {
  id: string;
  title: string;
  faculty: string;
  major: string;
  lecturer: string;
  status: CourseStatus;
  price: number;
  progress: number;
  accent: string;
  summary: string;
  chapters: CourseChapter[];
};

export const faculties = [
  {
    name: "Fakultas MIPA",
    majors: [
      "Matematika",
      "Ilmu Komputer",
      "Fisika",
      "Kimia",
      "Statistika",
      "Biologi",
    ],
  },
  {
    name: "Fakultas Teknik",
    majors: [
      "Teknik Informatika",
      "Teknik Elektro",
      "Teknik Industri",
      "Teknik Sipil",
    ],
  },
];

export const testimonials = [
  {
    name: "Naya Putri",
    major: "Ilmu Komputer 2024",
    quote:
      "Struktur Datanya enak diikuti. Saya bisa ulang materi stack sebelum praktikum tanpa cari video acak lagi.",
  },
  {
    name: "Raka Wibowo",
    major: "Matematika 2023",
    quote:
      "Rangkuman PDF dan kuisnya pas untuk cek konsep sebelum responsi Kalkulus.",
  },
  {
    name: "Mira Salma",
    major: "Statistika 2024",
    quote:
      "Dashboard rekomendasinya bikin saya tahu harus mulai dari materi mana dulu.",
  },
];

const sampleVideo =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

export const courses: Course[] = [
  {
    id: "kalkulus-i",
    title: "Kalkulus I",
    faculty: "Fakultas MIPA",
    major: "Matematika",
    lecturer: "Tim Tutor acads",
    status: "free",
    price: 0,
    progress: 38,
    accent: "bg-[#A3E635]",
    summary:
      "Dasar limit, turunan, dan aplikasi turunan untuk persiapan kelas awal MIPA.",
    chapters: [
      {
        title: "Bab 1: Limit dan Kontinuitas",
        sections: [
          {
            id: "limit-dasar",
            title: "Memahami Limit Fungsi",
            duration: "12 menit",
            description:
              "Materi pengantar tentang intuisi limit, notasi, dan cara membaca perilaku fungsi di sekitar titik tertentu.",
            pdfUrl: "/rangkuman-kalkulus.pdf",
            videoUrl: sampleVideo,
          },
          {
            id: "kontinuitas",
            title: "Kontinuitas Fungsi",
            duration: "10 menit",
            description:
              "Pelajari syarat fungsi kontinu dan cara mengenali diskontinuitas dari grafik maupun rumus.",
            pdfUrl: "/rangkuman-kalkulus.pdf",
            videoUrl: sampleVideo,
          },
        ],
      },
      {
        title: "Bab 2: Turunan",
        sections: [
          {
            id: "aturan-turunan",
            title: "Aturan Turunan Dasar",
            duration: "14 menit",
            description:
              "Bahas aturan pangkat, konstanta, penjumlahan, dan latihan cepat untuk turunan fungsi sederhana.",
            pdfUrl: "/rangkuman-kalkulus.pdf",
            videoUrl: sampleVideo,
          },
        ],
      },
    ],
  },
  {
    id: "aljabar-linear",
    title: "Aljabar Linear",
    faculty: "Fakultas MIPA",
    major: "Matematika",
    lecturer: "Dr. Simulasi acads",
    status: "free",
    price: 0,
    progress: 22,
    accent: "bg-[#A3E635]",
    summary:
      "Matriks, sistem persamaan linear, ruang vektor, dan transformasi linear.",
    chapters: [
      {
        title: "Bab 1: Matriks",
        sections: [
          {
            id: "operasi-matriks",
            title: "Operasi Matriks",
            duration: "11 menit",
            description:
              "Ringkasan operasi penjumlahan, perkalian skalar, perkalian matriks, dan identitas matriks.",
            pdfUrl: "/rangkuman-aljabar.pdf",
            videoUrl: sampleVideo,
          },
        ],
      },
      {
        title: "Bab 2: SPL",
        sections: [
          {
            id: "eliminasi-gauss",
            title: "Eliminasi Gauss",
            duration: "15 menit",
            description:
              "Langkah sistematis menyelesaikan SPL dengan operasi baris elementer.",
            pdfUrl: "/rangkuman-aljabar.pdf",
            videoUrl: sampleVideo,
          },
        ],
      },
    ],
  },
  {
    id: "struktur-data",
    title: "Struktur Data",
    faculty: "Fakultas MIPA",
    major: "Ilmu Komputer",
    lecturer: "Lab Mentor acads",
    status: "premium",
    price: 50000,
    progress: 0,
    accent: "bg-[#F97316]",
    summary:
      "Konsep array, linked list, stack, queue, tree, dan analisis kompleksitas untuk praktikum.",
    chapters: [
      {
        title: "Bab 1: Struktur Linear",
        sections: [
          {
            id: "array-stack-queue",
            title: "Array, Stack, dan Queue",
            duration: "18 menit",
            description:
              "Pahami struktur data linear, operasi push-pop-enqueue-dequeue, dan kapan memilih masing-masing struktur.",
            pdfUrl: "/rangkuman-struktur-data.pdf",
            videoUrl: sampleVideo,
          },
          {
            id: "linked-list",
            title: "Linked List",
            duration: "16 menit",
            description:
              "Membahas node, pointer, traversal, insertion, deletion, serta trade-off dibanding array.",
            pdfUrl: "/rangkuman-struktur-data.pdf",
            videoUrl: sampleVideo,
          },
        ],
      },
      {
        title: "Bab 2: Tree dan Graph",
        sections: [
          {
            id: "binary-tree",
            title: "Binary Tree Dasar",
            duration: "17 menit",
            description:
              "Kenali istilah root, leaf, depth, traversal preorder-inorder-postorder, dan contoh implementasi.",
            pdfUrl: "/rangkuman-struktur-data.pdf",
            videoUrl: sampleVideo,
          },
        ],
      },
    ],
  },
];

export function getCourse(courseId: string) {
  return courses.find((course) => course.id === courseId);
}

export function getSection(course: Course, sectionId: string) {
  return course.chapters
    .flatMap((chapter) => chapter.sections)
    .find((section) => section.id === sectionId);
}

export function getFirstSection(course: Course) {
  return course.chapters[0]?.sections[0];
}

export function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}
