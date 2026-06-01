export const translations = {
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      achievements: "Achievements",
      experience: "Experience",
      contact: "Contact",
      resume: "Resume"
    },
    hero: {
      greeting: "Hello, I am",
      title: "Full-Stack & Mobile Developer",
      subtitle: "Computer Science student at Bina Nusantara University, specialized in engineering high-performance mobile apps (Kotlin/Android) and modern full-stack web architectures.",
      cta_projects: "Explore My Work",
      cta_contact: "Let's Connect"
    },
    about: {
      title: "About Me",
      subtitle: "A glimpse into my background, skills, and coding philosophy.",
      p1: "I'm a Computer Science student at Bina Nusantara University (class of 2027) with a deep passion for building mobile and web solutions. I bridge the gap between creative UI design and high-performance backend systems.",
      p2: "Focused on writing clean, robust code, I leverage Google Cloud Platform (GCP) and Docker to deploy secure, scalable architectures. I love solving algorithmic challenges and architecting real-world applications.",
      details: {
        experience_label: "Location",
        experience_val: "Bandung, Indonesia",
        projects_label: "Education",
        projects_val: "Bina Nusantara University",
        availability_label: "Availability",
        availability_val: "Open to Internships & Freelance"
      }
    },
    skills: {
      title: "My Skills",
      subtitle: "Technologies and tools I use to bring ideas to life.",
      categories: {
        frontend: "Web & Frontend",
        backend: "Backend & Cloud",
        mobile: "Mobile Development",
        tools: "Tools & DevOps"
      }
    },
    projects: {
      title: "Featured Projects",
      subtitle: "A showcase of my recent work and technical achievements. Click any card to view the case study.",
      view_project: "View Case Study",
      github_link: "Source Code",
      items: [
        {
          title: "CornAI",
          category: "Mobile & AI Solution",
          desc: "An AI-powered solution developed to help Indonesian corn farmers address agricultural challenges (climate change, pests, and inefficient farming practices). Features real-time AI pest detection, CameraX scanning, weather data integration, and expert consultations.",
          tech: ["Kotlin", "Jetpack Compose", "Room DB", "CameraX", "DataStore", "MVVM"],
          role: "Android Developer & UI Designer",
          achievements: [
            "1st Place Winner of Hackathon elevAte Indonesia 2025.",
            "1st Place Winner of National Essay Competition SOLFACTION 2024.",
            "Implemented local storage history using Room DB and built a sleek CameraX scanner interface."
          ],
          caseStudy: {
            challenge: "Indonesian corn farmers frequently experience crop losses due to undetected leaf diseases. Existing agricultural services are often online-only, which fails in remote rural fields lacking internet connectivity.",
            solution: "We designed and engineered an offline-first Android application integrated with a localized YOLOv8 TFLite classification model. It allows farmers to instantly scan corn leaves and receive pest identification and mitigation steps completely offline.",
            keyFeatures: [
              "Real-time CameraX API camera capture with dynamic overlays.",
              "Room Database local history storage supporting exportable scan records.",
              "State persistence using DataStore for configuration and onboarding preferences."
            ]
          }
        },
        {
          title: "Tabayun",
          category: "AI-Based Mobile App",
          desc: "An AI-driven mobile application designed to help the younger generation combat misinformation and detect fake news circulating on social media. Integrated with machine learning classification models and an interactive chatbot for real-time verification.",
          tech: ["React Native", "Machine Learning", "Chatbot API", "Node.js", "MySQL"],
          role: "Lead Mobile Developer & System Designer",
          achievements: [
            "1st Place Winner of National Islamic Essay Competition by FOSSI FH Universitas Lampung 2024.",
            "Designed and integrated real-time news authenticity chatbot verification flow."
          ],
          caseStudy: {
            challenge: "The rapid spread of fake news and digital misinformation on social media confuses the younger generation and pollutes public discourse. There was a lack of mobile-centric verification tools.",
            solution: "We developed 'Tabayun', an AI-based mobile app where users can input headlines or links, which are processed through natural language processing (NLP) models. A chatbot provides interactive, real-time explanation and truth verification.",
            keyFeatures: [
              "AI-powered news classification and semantic analysis API integration.",
              "Interactive conversational verification chat interface.",
              "Fast and secure backend database schema linking verified sources."
            ]
          }
        },
        {
          title: "Hoax Detection - Web App",
          category: "Web Application",
          desc: "A responsive web application that detects misinformation in online news articles using machine learning algorithms. The application analyzes raw news text inputs and validates their authenticity using NLP models.",
          tech: ["React.js", "Node.js", "Express", "NLP Models", "GCP"],
          role: "Full-Stack Developer",
          achievements: [
            "Developed responsive and fluid glassmorphism UI using React.",
            "Built classification APIs and deployed the application environment on GCP."
          ],
          github: "https://github.com/fakhridwptra/Hoax-Detection",
          caseStudy: {
            challenge: "News aggregators and web readers lack a convenient, immediate way to filter fake news or verify paragraphs while browsing articles on desktop or mobile browsers.",
            solution: "Created a full-stack web application featuring an optimized classification model. Users can paste news articles to see a detailed percentage breakdown of authenticity and contextual confidence scores.",
            keyFeatures: [
              "JWT-secured API authentication structure for verified publishers.",
              "Google Cloud Compute Engine deployment using containerized environments.",
              "Responsive and clean modern styling with dynamic visual output charts."
            ]
          }
        }
      ]
    },
    achievements: {
      title: "Honors & Awards",
      subtitle: "Competitive highlights and coding contest recognition.",
      items: [
        {
          title: "1st Place Winner",
          organization: "Hackathon elevAte Indonesia 2025",
          desc: "Awarded by Microsoft for project CornAI: AI for Sustainable Corn Farming."
        },
        {
          title: "1st Place Winner",
          organization: "National Essay Competition by SOLFACTION 2024",
          desc: "Awarded by Universitas Sebelas Maret for essay on CornAI sub-theme: Technological Innovation in Agriculture."
        },
        {
          title: "1st Place Winner",
          organization: "National Islamic Essay Competition by FOSSI FH U Lampung 2024",
          desc: "Awarded for TABAYUN: AI-Based Application to Combat Fake News."
        },
        {
          title: "Honorable Mention",
          organization: "ICPC Asia Jakarta Regional Contest 2024 / 2022",
          desc: "Represented Bina Nusantara University in solving complex algorithmic problems under time constraints using C."
        }
      ]
    },
    experience: {
      title: "Education & Cloud Skills",
      subtitle: "My academic path and technological milestones.",
      items: [
        {
          period: "2023 - Present",
          role: "Bachelor of Computer Science (B.Comp.Sc.)",
          company: "Bina Nusantara University",
          desc: "Relevant courses: Web Programming, Database Systems, Information Systems, Software Engineering, Cloud Computing. Expected graduation: 2027 in Bandung, Indonesia."
        },
        {
          period: "2024 - 2025",
          role: "Cloud Deployment & DevOps Projects",
          company: "Independent Projects & Contests",
          desc: "Containerized full-stack web applications using Docker Desktop for consistency. Deployed, configured, and tested application environments on Google Cloud Platform (GCP) Compute Engine."
        }
      ]
    },
    philosophy: {
      title: "My Development Philosophy",
      quote: "Software engineering is more than writing code—it is about crafting reliable systems, solving complex challenges, and creating real-world impact. I believe in clean code, strong architectures, and continuous growth.",
      author: "Fakhri Dwi Putra"
    },
    contact: {
      title: "Get In Touch",
      subtitle: "Let's collaborate on web, mobile, or cloud projects! Direct inquiries are welcome.",
      name_placeholder: "Your Name",
      email_placeholder: "Your Email",
      msg_placeholder: "Your Message",
      submit: "Send Message",
      sending: "Sending...",
      success: "Message sent successfully!",
      error: "Delivery issue. Please contact me directly via WhatsApp or email on the left.",
      whatsapp_title: "WhatsApp / Call",
      email_title: "Email",
      location_title: "Location",
      linkedin_title: "LinkedIn",
      modal_close: "Close"
    },
    footer: {
      copyright: "© {year} Fakhri Dwi Putra. Built with React & Passion."
    }
  },
  id: {
    nav: {
      about: "Tentang",
      skills: "Keahlian",
      projects: "Proyek",
      achievements: "Prestasi",
      experience: "Pendidikan",
      contact: "Kontak",
      resume: "CV"
    },
    hero: {
      greeting: "Halo, saya",
      title: "Full-Stack & Mobile Developer",
      subtitle: "Mahasiswa Ilmu Komputer di Universitas Bina Nusantara, spesialisasi dalam merekayasa aplikasi mobile berkinerja tinggi (Kotlin/Android) dan arsitektur web full-stack modern.",
      cta_projects: "Lihat Karya Saya",
      cta_contact: "Hubungi Saya"
    },
    about: {
      title: "Tentang Saya",
      subtitle: "Sekilas tentang latar belakang dan filosofi koding saya.",
      p1: "Saya adalah mahasiswa Ilmu Komputer di Universitas Bina Nusantara (lulus 2027) dengan hasrat besar dalam membangun solusi mobile dan web. Saya menjembatani desain UI yang memikat dengan sistem backend berkinerja tinggi.",
      p2: "Berfokus pada penulisan kode yang bersih dan kokoh, saya memanfaatkan Google Cloud Platform (GCP) dan Docker untuk mendeploy arsitektur yang aman dan scalable. Saya menyukai tantangan algoritma dan merancang aplikasi dunia nyata.",
      details: {
        experience_label: "Lokasi",
        experience_val: "Bandung, Indonesia",
        projects_label: "Pendidikan",
        projects_val: "Universitas Bina Nusantara",
        availability_label: "Ketersediaan",
        availability_val: "Terbuka untuk Magang & Freelance"
      }
    },
    skills: {
      title: "Keahlian Saya",
      subtitle: "Teknologi dan alat yang saya gunakan untuk mewujudkan ide menjadi nyata.",
      categories: {
        frontend: "Web & Frontend",
        backend: "Backend & Cloud",
        mobile: "Pengembangan Mobile",
        tools: "Alat & DevOps"
      }
    },
    projects: {
      title: "Proyek Unggulan",
      subtitle: "Galeri karya terbaru dan pencapaian teknis saya. Klik kartu proyek untuk melihat studi kasus.",
      view_project: "Lihat Studi Kasus",
      github_link: "Kode Sumber",
      items: [
        {
          title: "CornAI",
          category: "Solusi Mobile & AI",
          desc: "Solusi bertenaga AI yang dikembangkan untuk membantu petani jagung di Indonesia mengatasi tantangan pertanian (perubahan iklim, hama, dan irigasi tidak efisien). Dilengkapi deteksi hama AI real-time, scanner CameraX, integrasi cuaca, dan konsultasi ahli.",
          tech: ["Kotlin", "Jetpack Compose", "Room DB", "CameraX", "DataStore", "MVVM"],
          role: "Android Developer & UI Designer",
          achievements: [
            "Juara 1 Hackathon elevAte Indonesia 2025.",
            "Juara 1 Lomba Esai Nasional SOLFACTION 2024.",
            "Mengimplementasikan riwayat penyimpanan lokal dengan Room DB serta antarmuka pemindai CameraX."
          ],
          caseStudy: {
            challenge: "Petani jagung di Indonesia sering kali mengalami kerugian akibat penyakit daun yang terlambat dideteksi. Layanan konsultasi yang ada umumnya memerlukan internet, yang sulit diakses di area persawahan terpencil.",
            solution: "Kami merancang aplikasi Android offline-first yang terintegrasi dengan model klasifikasi YOLOv8 TFLite lokal. Petani dapat memindai daun jagung secara instan dan langsung mendapatkan diagnosis serta rekomendasi penanganan tanpa internet.",
            keyFeatures: [
              "Antarmuka kamera real-time dengan CameraX API dan overlay panduan dinamis.",
              "Room Database untuk riwayat pemindaian lokal yang bisa diekspor.",
              "Penyimpanan preferensi onboarding dan konfigurasi dengan Jetpack DataStore."
            ]
          }
        },
        {
          title: "Tabayun",
          category: "Aplikasi Mobile AI",
          desc: "Aplikasi mobile berbasis AI untuk membantu generasi muda mendeteksi berita bohong (hoax) di media sosial. Terintegrasi dengan klasifikasi machine learning serta chatbot interaktif untuk verifikasi fakta secara real-time.",
          tech: ["React Native", "Machine Learning", "Chatbot API", "Node.js", "MySQL"],
          role: "Lead Mobile Developer & Perancang Sistem",
          achievements: [
            "Juara 1 Lomba Esai Islami Nasional oleh FOSSI FH Universitas Lampung 2024.",
            "Merancang alur verifikasi keaslian berita dengan chatbot interaktif secara real-time."
          ],
          caseStudy: {
            challenge: "Penyebaran berita bohong (hoax) di media sosial sangat cepat dan membingungkan generasi muda. Belum ada alat verifikasi yang praktis di perangkat seluler mereka.",
            solution: "Kami mengembangkan 'Tabayun', aplikasi mobile di mana pengguna dapat memasukkan judul berita atau tautan media sosial. AI akan memproses teks menggunakan model NLP, dan chatbot interaktif akan memverifikasi serta memberikan penjelasan fakta.",
            keyFeatures: [
              "Integrasi API analisis semantik dan klasifikasi kebenaran berita berbasis AI.",
              "Antarmuka chat interaktif untuk proses verifikasi dengan chatbot secara real-time.",
              "Backend database cepat yang menghubungkan berita dengan sumber kredibel."
            ]
          }
        },
        {
          title: "Hoax Detection - Web App",
          category: "Aplikasi Web",
          desc: "Aplikasi web responsif untuk mendeteksi disinformasi pada artikel berita online menggunakan algoritma machine learning. Aplikasi menganalisis teks artikel berita mentah dan memvalidasi keasliannya menggunakan model NLP.",
          tech: ["React.js", "Node.js", "Express", "Model NLP", "GCP"],
          role: "Full-Stack Developer",
          achievements: [
            "Mengembangkan antarmuka glassmorphism yang responsif menggunakan React.",
            "Membangun API klasifikasi dan menyebarkan lingkungan aplikasi pada GCP."
          ],
          github: "https://github.com/fakhridwptra/Hoax-Detection",
          caseStudy: {
            challenge: "Banyak pengguna membaca artikel berita di browser tanpa menyadari keasliannya. Menyalin berita ke alat deteksi eksternal sering kali dianggap merepotkan.",
            solution: "Membangun aplikasi web full-stack yang memproses paragraf berita secara instan. Menampilkan persentase tingkat keaslian artikel secara visual dengan akurasi tinggi.",
            keyFeatures: [
              "Otentikasi API yang aman menggunakan JSON Web Token (JWT).",
              "Sistem backend yang disebarkan pada Google Cloud Platform (GCP) Compute Engine menggunakan Docker.",
              "Tampilan chart performa dinamis dengan desain gelap modern."
            ]
          }
        }
      ]
    },
    achievements: {
      title: "Penghargaan & Prestasi",
      subtitle: "Pencapaian kompetisi dan pengakuan dalam kontes pemrograman.",
      items: [
        {
          title: "Juara 1 Nasional",
          organization: "Hackathon elevAte Indonesia 2025",
          desc: "Diberikan oleh Microsoft untuk proyek CornAI: AI untuk Pertanian Jagung Berkelanjutan."
        },
        {
          title: "Juara 1 Nasional",
          organization: "Lomba Esai Nasional SOLFACTION 2024",
          desc: "Diberikan oleh Universitas Sebelas Maret untuk esai sub-tema CornAI: Inovasi Teknologi dalam Pertanian."
        },
        {
          title: "Juara 1 Nasional",
          organization: "Lomba Esai Islami Nasional FOSSI FH U Lampung 2024",
          desc: "Diberikan untuk TABAYUN: Aplikasi Berbasis AI untuk Memerangi Hoax."
        },
        {
          title: "Honorable Mention",
          organization: "ICPC Asia Jakarta Regional Contest 2024 / 2022",
          desc: "Mewakili Universitas Bina Nusantara dalam menyelesaikan masalah algoritma kompleks dengan batas waktu menggunakan bahasa C."
        }
      ]
    },
    experience: {
      title: "Pendidikan & Cloud",
      subtitle: "Jalur akademis dan pencapaian teknologi saya.",
      items: [
        {
          period: "2023 - Sekarang",
          role: "Sarjana Ilmu Komputer (S.Kom.)",
          company: "Universitas Bina Nusantara",
          desc: "Mata kuliah relevan: Pemrograman Web, Sistem Database, Sistem Informasi, Rekayasa Perangkat Lunak, Cloud Computing. Perkiraan lulus: 2027 di Bandung, Indonesia."
        },
        {
          period: "2024 - 2025",
          role: "Proyek Deployment Cloud & DevOps",
          company: "Proyek Mandiri & Kompetisi",
          desc: "Melakukan kontainerisasi aplikasi web full-stack menggunakan Docker Desktop untuk konsistensi lingkungan. Mendeploy, mengonfigurasi, dan menguji aplikasi pada Google Cloud Platform (GCP) Compute Engine."
        }
      ]
    },
    philosophy: {
      title: "Filosofi Kerja Saya",
      quote: "Rekayasa perangkat lunak lebih dari sekadar menulis kode—ini tentang merancang sistem yang andal, memecahkan tantangan kompleks, dan menciptakan dampak nyata. Saya percaya pada kode yang bersih, arsitektur kuat, dan pembelajaran berkelanjutan.",
      author: "Fakhri Dwi Putra"
    },
    contact: {
      title: "Hubungi Saya",
      subtitle: "Mari berkolaborasi pada proyek web, mobile, atau cloud! Hubungi saya langsung melalui formulir di bawah.",
      name_placeholder: "Nama Anda",
      email_placeholder: "Email Anda",
      msg_placeholder: "Pesan Anda",
      submit: "Kirim Pesan",
      sending: "Mengirim...",
      success: "Pesan berhasil dikirim!",
      error: "Terjadi kendala pengiriman. Hubungi saya langsung melalui WhatsApp atau Email di bagian samping!",
      whatsapp_title: "WhatsApp / Telepon",
      email_title: "Email",
      location_title: "Lokasi",
      linkedin_title: "LinkedIn",
      modal_close: "Tutup"
    },
    footer: {
      copyright: "© {year} Fakhri Dwi Putra. Dibuat dengan React & Sepenuh Hati."
    }
  }
};
