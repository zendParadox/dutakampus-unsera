import { PrismaClient, Role, InventoryStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
    console.log("🌱 Starting seed...");

    // Clear existing data
    await prisma.juryScore.deleteMany();
    await prisma.scoringConfig.deleteMany();
    await prisma.document.deleteMany();
    await prisma.news.deleteMany();
    await prisma.announcement.deleteMany();
    await prisma.galleryItem.deleteMany();
    await prisma.event.deleteMany();
    await prisma.inventoryItem.deleteMany();
    await prisma.participant.deleteMany();
    await prisma.user.deleteMany();

    console.log("✅ Cleared existing data");

    // ==================== USERS ====================
    const hashedPassword = await bcrypt.hash("password123", 10);

    const users = await Promise.all([
        // Ketua Panitia
        prisma.user.create({
            data: {
                email: "ketua@dutakampus.ac.id",
                password: hashedPassword,
                name: "Ahmad Fauzan Hakim",
                role: Role.KETUA,
            },
        }),
        // Wakil Ketua
        prisma.user.create({
            data: {
                email: "wakil@dutakampus.ac.id",
                password: hashedPassword,
                name: "Siti Nurhaliza",
                role: Role.WAKIL,
            },
        }),
        // Sekretaris
        prisma.user.create({
            data: {
                email: "sekretaris@dutakampus.ac.id",
                password: hashedPassword,
                name: "Dewi Anggraini",
                role: Role.SEKRETARIS,
            },
        }),
        // Humas
        prisma.user.create({
            data: {
                email: "humas@dutakampus.ac.id",
                password: hashedPassword,
                name: "Rizky Pratama",
                role: Role.HUMAS,
            },
        }),
        // PDD (Perlengkapan, Dekorasi, Dokumentasi)
        prisma.user.create({
            data: {
                email: "pdd@dutakampus.ac.id",
                password: hashedPassword,
                name: "Muhammad Irfan",
                role: Role.PDD,
            },
        }),
        // Acara
        prisma.user.create({
            data: {
                email: "acara@dutakampus.ac.id",
                password: hashedPassword,
                name: "Anisa Putri Maharani",
                role: Role.ACARA,
            },
        }),
        // Alat
        prisma.user.create({
            data: {
                email: "alat@dutakampus.ac.id",
                password: hashedPassword,
                name: "Budi Santoso",
                role: Role.ALAT,
            },
        }),
        // Panitia
        prisma.user.create({
            data: {
                email: "panitia1@dutakampus.ac.id",
                password: hashedPassword,
                name: "Rina Wulandari",
                role: Role.PANITIA,
            },
        }),
        prisma.user.create({
            data: {
                email: "panitia2@dutakampus.ac.id",
                password: hashedPassword,
                name: "Dimas Arya Putra",
                role: Role.PANITIA,
            },
        }),
        // Juri
        prisma.user.create({
            data: {
                email: "juri1@dutakampus.ac.id",
                password: hashedPassword,
                name: "Dr. Hj. Sri Mulyani, M.Pd",
                role: Role.JURI,
            },
        }),
        prisma.user.create({
            data: {
                email: "juri2@dutakampus.ac.id",
                password: hashedPassword,
                name: "Prof. Dr. Bambang Sudibyo",
                role: Role.JURI,
            },
        }),
        prisma.user.create({
            data: {
                email: "juri3@dutakampus.ac.id",
                password: hashedPassword,
                name: "Dra. Kartini Wijaya, M.Si",
                role: Role.JURI,
            },
        }),
    ]);

    const [ketua, wakil, sekretaris, humas, pdd, acara, alat, panitia1, panitia2, juri1, juri2, juri3] = users;

    console.log(`✅ Created ${users.length} users`);

    // ==================== SCORING CONFIG ====================
    await prisma.scoringConfig.create({
        data: {
            pembekalanPct: 30,
            grandFinalPct: 70,
            isActive: true,
            updatedBy: ketua.id,
        },
    });

    console.log("✅ Created scoring config");

    // ==================== PARTICIPANTS ====================
    const participants = await Promise.all([
        prisma.participant.create({
            data: {
                name: "Aulia Rahma Putri",
                nim: "2024101001",
                jurusan: "Teknik Informatika",
                fakultas: "Fakultas Teknik",
                photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
                pembekalanScore: 85.5,
                grandFinalScore: 88.0,
                finalScore: 87.25,
                rank: 1,
            },
        }),
        prisma.participant.create({
            data: {
                name: "Muhammad Rizal Fadillah",
                nim: "2024102002",
                jurusan: "Manajemen",
                fakultas: "Fakultas Ekonomi dan Bisnis",
                photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
                pembekalanScore: 82.0,
                grandFinalScore: 90.5,
                finalScore: 87.95,
                rank: 2,
            },
        }),
        prisma.participant.create({
            data: {
                name: "Nabila Sari Dewi",
                nim: "2024103003",
                jurusan: "Ilmu Komunikasi",
                fakultas: "Fakultas Ilmu Sosial dan Politik",
                photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
                pembekalanScore: 88.0,
                grandFinalScore: 85.0,
                finalScore: 85.9,
                rank: 3,
            },
        }),
        prisma.participant.create({
            data: {
                name: "Kevin Aditya Pratama",
                nim: "2024104004",
                jurusan: "Hukum",
                fakultas: "Fakultas Hukum",
                photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
                pembekalanScore: 80.0,
                grandFinalScore: 87.5,
                finalScore: 85.25,
                rank: 4,
            },
        }),
        prisma.participant.create({
            data: {
                name: "Indah Permata Sari",
                nim: "2024105005",
                jurusan: "Kedokteran",
                fakultas: "Fakultas Kedokteran",
                photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
                pembekalanScore: 86.5,
                grandFinalScore: 83.0,
                finalScore: 84.05,
                rank: 5,
            },
        }),
        prisma.participant.create({
            data: {
                name: "Farhan Maulana",
                nim: "2024106006",
                jurusan: "Akuntansi",
                fakultas: "Fakultas Ekonomi dan Bisnis",
                photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
                pembekalanScore: 78.5,
                grandFinalScore: 86.0,
                finalScore: 83.75,
                rank: 6,
            },
        }),
        prisma.participant.create({
            data: {
                name: "Zahra Amelia",
                nim: "2024107007",
                jurusan: "Psikologi",
                fakultas: "Fakultas Psikologi",
                photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
                pembekalanScore: 84.0,
                grandFinalScore: 82.5,
                finalScore: 82.95,
                rank: 7,
            },
        }),
        prisma.participant.create({
            data: {
                name: "Daffa Ardiansyah",
                nim: "2024108008",
                jurusan: "Teknik Sipil",
                fakultas: "Fakultas Teknik",
                photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
                pembekalanScore: 79.0,
                grandFinalScore: 84.0,
                finalScore: 82.5,
                rank: 8,
            },
        }),
        prisma.participant.create({
            data: {
                name: "Salma Khoirunnisa",
                nim: "2024109009",
                jurusan: "Sastra Inggris",
                fakultas: "Fakultas Ilmu Budaya",
                photo: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400",
                pembekalanScore: 83.5,
                grandFinalScore: 80.0,
                finalScore: 81.05,
                rank: 9,
            },
        }),
        prisma.participant.create({
            data: {
                name: "Raka Putra Wijaya",
                nim: "2024110010",
                jurusan: "Sistem Informasi",
                fakultas: "Fakultas Teknik",
                photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400",
                pembekalanScore: 77.0,
                grandFinalScore: 82.0,
                finalScore: 80.5,
                rank: 10,
            },
        }),
    ]);

    console.log(`✅ Created ${participants.length} participants`);

    // ==================== JURY SCORES ====================
    const juryList = [juri1, juri2, juri3];
    const categories = ["Wawancara", "Talent", "Penampilan", "Public Speaking"];
    const stages = ["PEMBEKALAN", "GRAND_FINAL"];

    for (const participant of participants) {
        for (const jury of juryList) {
            for (const category of categories) {
                for (const stage of stages) {
                    await prisma.juryScore.create({
                        data: {
                            participantId: participant.id,
                            juryId: jury.id,
                            category,
                            score: Math.floor(Math.random() * 20) + 75, // 75-95
                            notes: `Penilaian ${category} tahap ${stage}`,
                            stage,
                        },
                    });
                }
            }
        }
    }

    console.log("✅ Created jury scores");

    // ==================== DOCUMENTS ====================
    const documents = [
        {
            name: "Proposal Kegiatan Duta Kampus 2024",
            description: "Proposal lengkap kegiatan pemilihan Duta Kampus tahun 2024",
            category: "Proposal",
            year: "2024/2025",
            fileUrl: "https://drive.google.com/file/d/proposal_2024",
            fileName: "proposal_duta_kampus_2024.pdf",
            fileSize: 2457600,
            uploadedBy: sekretaris.id,
        },
        {
            name: "LPJ Duta Kampus 2023",
            description: "Laporan Pertanggungjawaban kegiatan Duta Kampus 2023",
            category: "LPJ",
            year: "2023/2024",
            fileUrl: "https://drive.google.com/file/d/lpj_2023",
            fileName: "lpj_duta_kampus_2023.pdf",
            fileSize: 3145728,
            uploadedBy: sekretaris.id,
        },
        {
            name: "Surat Undangan Juri",
            description: "Template surat undangan untuk dewan juri",
            category: "Surat",
            year: "2024/2025",
            fileUrl: "https://drive.google.com/file/d/surat_undangan_juri",
            fileName: "surat_undangan_juri.docx",
            fileSize: 524288,
            uploadedBy: sekretaris.id,
        },
        {
            name: "Template Sertifikat Peserta",
            description: "Template sertifikat untuk peserta Duta Kampus",
            category: "Template",
            year: "2024/2025",
            fileUrl: "https://drive.google.com/file/d/template_sertifikat",
            fileName: "template_sertifikat_peserta.pptx",
            fileSize: 1048576,
            uploadedBy: pdd.id,
        },
        {
            name: "Rundown Acara Grand Final",
            description: "Susunan acara Grand Final Duta Kampus 2024",
            category: "Template",
            year: "2024/2025",
            fileUrl: "https://drive.google.com/file/d/rundown_grand_final",
            fileName: "rundown_grand_final.xlsx",
            fileSize: 256000,
            uploadedBy: acara.id,
        },
    ];

    for (const doc of documents) {
        await prisma.document.create({ data: doc });
    }

    console.log(`✅ Created ${documents.length} documents`);

    // ==================== NEWS ====================
    const newsItems = [
        {
            title: "Pembukaan Pendaftaran Duta Kampus 2024 Resmi Dibuka!",
            slug: "pembukaan-pendaftaran-duta-kampus-2024",
            content: `
        <p>Dengan penuh antusiasme, kami mengumumkan bahwa pendaftaran Duta Kampus 2024 resmi dibuka mulai hari ini!</p>
        <p>Duta Kampus adalah ajang bergengsi untuk mencari mahasiswa-mahasiswi terbaik yang akan menjadi representasi kebanggaan kampus.</p>
        <h2>Persyaratan Peserta:</h2>
        <ul>
          <li>Mahasiswa aktif minimal semester 2</li>
          <li>IPK minimal 3.00</li>
          <li>Tidak sedang dalam masa skorsing</li>
          <li>Memiliki prestasi akademik atau non-akademik</li>
        </ul>
        <p>Segera daftarkan diri Anda dan jadilah bagian dari sejarah kampus!</p>
      `,
            excerpt: "Pendaftaran Duta Kampus 2024 resmi dibuka. Ayo daftarkan diri Anda dan jadilah representasi kebanggaan kampus!",
            coverImage: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800",
            isPublished: true,
            publishedAt: new Date("2024-09-01"),
            authorId: humas.id,
        },
        {
            title: "Technical Meeting Duta Kampus 2024 Sukses Digelar",
            slug: "technical-meeting-duta-kampus-2024",
            content: `
        <p>Technical Meeting Duta Kampus 2024 telah sukses digelar di Aula Utama kampus pada Sabtu, 15 September 2024.</p>
        <p>Acara ini dihadiri oleh 30 finalis terpilih yang akan berlaga memperebutkan gelar Duta Kampus.</p>
        <p>Dalam kesempatan ini, panitia menjelaskan berbagai hal teknis mulai dari jadwal kegiatan, tata tertib, hingga kriteria penilaian.</p>
      `,
            excerpt: "Technical Meeting sukses digelar dengan dihadiri 30 finalis terpilih.",
            coverImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
            isPublished: true,
            publishedAt: new Date("2024-09-15"),
            authorId: humas.id,
        },
        {
            title: "Karantina Duta Kampus: Menempa Karakter dan Kepemimpinan",
            slug: "karantina-duta-kampus-2024",
            content: `
        <p>Para finalis Duta Kampus 2024 menjalani masa karantina selama 3 hari di Villa Hambalang.</p>
        <p>Selama karantina, peserta mengikuti berbagai kegiatan pembinaan karakter, pelatihan public speaking, dan bonding session.</p>
        <p>Kegiatan ini bertujuan untuk membentuk karakter kepemimpinan dan mempererat hubungan antar finalis.</p>
      `,
            excerpt: "Finalis menjalani karantina 3 hari untuk pembinaan karakter dan kepemimpinan.",
            coverImage: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800",
            isPublished: true,
            publishedAt: new Date("2024-10-01"),
            authorId: humas.id,
        },
        {
            title: "Grand Final Duta Kampus 2024: Malam Puncak yang Memukau",
            slug: "grand-final-duta-kampus-2024",
            content: `
        <p>Grand Final Duta Kampus 2024 sukses digelar di Auditorium Utama pada Sabtu, 15 Oktober 2024.</p>
        <p>Acara yang dihadiri lebih dari 500 tamu undangan ini menampilkan berbagai penampilan memukau dari para finalis.</p>
        <p>Selamat kepada pemenang!</p>
      `,
            excerpt: "Grand Final Duta Kampus 2024 sukses digelar dengan penampilan memukau dari para finalis.",
            coverImage: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800",
            isPublished: true,
            publishedAt: new Date("2024-10-15"),
            authorId: humas.id,
        },
    ];

    for (const news of newsItems) {
        await prisma.news.create({ data: news });
    }

    console.log(`✅ Created ${newsItems.length} news articles`);

    // ==================== ANNOUNCEMENTS ====================
    const announcements = [
        {
            title: "Rapat Koordinasi Panitia",
            message: "Seluruh panitia diwajibkan hadir rapat koordinasi hari Senin, 25 November 2024 pukul 15.00 di Ruang Rapat BEM.",
            priority: "high",
            targetRole: null,
            isActive: true,
            expiresAt: new Date("2024-11-26"),
            authorId: ketua.id,
        },
        {
            title: "Pengumpulan Dokumentasi Kegiatan",
            message: "Bagi divisi PDD, harap mengumpulkan semua dokumentasi kegiatan paling lambat 30 November 2024.",
            priority: "normal",
            targetRole: "PDD",
            isActive: true,
            expiresAt: new Date("2024-12-01"),
            authorId: ketua.id,
        },
        {
            title: "Form Penilaian Juri Sudah Tersedia",
            message: "Para juri dapat mengakses form penilaian melalui dashboard. Harap mengisi sebelum Grand Final.",
            priority: "urgent",
            targetRole: "JURI",
            isActive: true,
            expiresAt: new Date("2024-10-14"),
            authorId: acara.id,
        },
        {
            title: "Pengembalian Inventaris",
            message: "Harap semua inventaris yang dipinjam dikembalikan ke gudang paling lambat 1 minggu setelah acara berakhir.",
            priority: "normal",
            targetRole: null,
            isActive: true,
            expiresAt: new Date("2024-10-22"),
            authorId: alat.id,
        },
    ];

    for (const announcement of announcements) {
        await prisma.announcement.create({ data: announcement });
    }

    console.log(`✅ Created ${announcements.length} announcements`);

    // ==================== GALLERY ITEMS ====================
    const galleryItems = [
        {
            imageUrl: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800",
            thumbnailUrl: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=200",
            caption: "Pembukaan Grand Final Duta Kampus 2024",
            albumName: "Grand Final 2024",
            eventDate: new Date("2024-10-15"),
            uploadedBy: pdd.id,
        },
        {
            imageUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800",
            thumbnailUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=200",
            caption: "Sesi Wawancara dengan Dewan Juri",
            albumName: "Grand Final 2024",
            eventDate: new Date("2024-10-15"),
            uploadedBy: pdd.id,
        },
        {
            imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
            thumbnailUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=200",
            caption: "Technical Meeting peserta",
            albumName: "Technical Meeting",
            eventDate: new Date("2024-09-15"),
            uploadedBy: pdd.id,
        },
        {
            imageUrl: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800",
            thumbnailUrl: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=200",
            caption: "Kegiatan Karantina - Outbound",
            albumName: "Karantina 2024",
            eventDate: new Date("2024-10-01"),
            uploadedBy: pdd.id,
        },
        {
            imageUrl: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800",
            thumbnailUrl: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=200",
            caption: "Penampilan Talent Show",
            albumName: "Grand Final 2024",
            eventDate: new Date("2024-10-15"),
            uploadedBy: pdd.id,
        },
        {
            imageUrl: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800",
            thumbnailUrl: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=200",
            caption: "Pengumuman Pemenang",
            albumName: "Grand Final 2024",
            eventDate: new Date("2024-10-15"),
            uploadedBy: pdd.id,
        },
    ];

    for (const item of galleryItems) {
        await prisma.galleryItem.create({ data: item });
    }

    console.log(`✅ Created ${galleryItems.length} gallery items`);

    // ==================== EVENTS ====================
    const events = [
        {
            title: "Pembukaan Pendaftaran Online",
            description: "Pendaftaran peserta Duta Kampus 2024 dibuka secara online melalui website resmi.",
            date: new Date("2024-09-01T08:00:00"),
            endDate: new Date("2024-09-10T23:59:59"),
            location: "Online",
            category: "Pendaftaran",
            color: "#10B981",
            isPublic: true,
            createdBy: acara.id,
        },
        {
            title: "Seleksi Administrasi",
            description: "Verifikasi kelengkapan berkas dan persyaratan peserta.",
            date: new Date("2024-09-11T09:00:00"),
            endDate: new Date("2024-09-13T17:00:00"),
            location: "Sekretariat BEM",
            category: "Seleksi",
            color: "#F59E0B",
            isPublic: true,
            createdBy: acara.id,
        },
        {
            title: "Technical Meeting",
            description: "Penjelasan teknis kepada seluruh finalis terpilih.",
            date: new Date("2024-09-15T13:00:00"),
            endDate: new Date("2024-09-15T16:00:00"),
            location: "Aula Utama Kampus",
            category: "Technical Meeting",
            color: "#3B82F6",
            isPublic: true,
            createdBy: acara.id,
        },
        {
            title: "Karantina Finalis",
            description: "Kegiatan karantina untuk pembinaan karakter dan kepemimpinan.",
            date: new Date("2024-10-01T07:00:00"),
            endDate: new Date("2024-10-03T17:00:00"),
            location: "Villa Hambalang, Bogor",
            category: "Karantina",
            color: "#8B5CF6",
            isPublic: true,
            createdBy: acara.id,
        },
        {
            title: "Gladi Resik Grand Final",
            description: "Persiapan akhir sebelum malam puncak Grand Final.",
            date: new Date("2024-10-14T13:00:00"),
            endDate: new Date("2024-10-14T21:00:00"),
            location: "Auditorium Utama",
            category: "Persiapan",
            color: "#EC4899",
            isPublic: false,
            createdBy: acara.id,
        },
        {
            title: "Grand Final Duta Kampus 2024",
            description: "Malam puncak pemilihan Duta Kampus 2024 dengan berbagai penampilan spektakuler.",
            date: new Date("2024-10-15T18:00:00"),
            endDate: new Date("2024-10-15T22:00:00"),
            location: "Auditorium Utama Kampus",
            category: "Grand Final",
            color: "#EF4444",
            isPublic: true,
            createdBy: acara.id,
        },
        {
            title: "Rapat Evaluasi Panitia",
            description: "Evaluasi keseluruhan rangkaian kegiatan Duta Kampus 2024.",
            date: new Date("2024-10-22T14:00:00"),
            endDate: new Date("2024-10-22T17:00:00"),
            location: "Ruang Rapat BEM",
            category: "Rapat",
            color: "#6B7280",
            isPublic: false,
            createdBy: ketua.id,
        },
    ];

    for (const event of events) {
        await prisma.event.create({ data: event });
    }

    console.log(`✅ Created ${events.length} events`);

    // ==================== INVENTORY ITEMS ====================
    const inventoryItems = [
        {
            name: "Backdrop Grand Final",
            description: "Backdrop utama untuk panggung Grand Final ukuran 6x3 meter",
            quantity: 1,
            status: InventoryStatus.TERSEDIA,
            pic: "Divisi PDD",
            location: "Gudang BEM Lt. 2",
            notes: "Kondisi baik, sudah digunakan 2x",
            createdBy: alat.id,
        },
        {
            name: "Standing Banner",
            description: "Standing banner X-Banner ukuran 160x60cm",
            quantity: 10,
            status: InventoryStatus.TERSEDIA,
            pic: "Divisi PDD",
            location: "Gudang BEM Lt. 2",
            createdBy: alat.id,
        },
        {
            name: "Wireless Microphone",
            description: "Mic wireless Shure SM58 lengkap dengan receiver",
            quantity: 4,
            status: InventoryStatus.DIPINJAM,
            pic: "Divisi Alat",
            location: "Ruang Sound System",
            borrowedBy: "Panitia Grand Final",
            borrowedAt: new Date("2024-10-14"),
            createdBy: alat.id,
        },
        {
            name: "Projector Epson EB-X51",
            description: "Projector 3600 lumens dengan kabel HDMI",
            quantity: 2,
            status: InventoryStatus.TERSEDIA,
            pic: "Divisi Alat",
            location: "Ruang Multimedia",
            createdBy: alat.id,
        },
        {
            name: "Kamera DSLR Canon EOS 80D",
            description: "Kamera DSLR dengan lensa kit 18-135mm",
            quantity: 2,
            status: InventoryStatus.TERSEDIA,
            pic: "Divisi PDD",
            location: "Ruang Sekretariat",
            createdBy: pdd.id,
        },
        {
            name: "Tripod Video Professional",
            description: "Tripod video fluid head untuk dokumentasi",
            quantity: 3,
            status: InventoryStatus.TERSEDIA,
            pic: "Divisi PDD",
            location: "Ruang Sekretariat",
            createdBy: pdd.id,
        },
        {
            name: "LED Par Light",
            description: "LED Par 54x3W RGBW untuk lighting panggung",
            quantity: 8,
            status: InventoryStatus.TERSEDIA,
            pic: "Divisi Alat",
            location: "Gudang Alat",
            createdBy: alat.id,
        },
        {
            name: "Meja Registrasi",
            description: "Meja lipat portable ukuran 180x60cm",
            quantity: 6,
            status: InventoryStatus.TERSEDIA,
            pic: "Divisi Alat",
            location: "Gudang BEM Lt. 1",
            createdBy: alat.id,
        },
        {
            name: "Kursi Lipat",
            description: "Kursi lipat plastik untuk peserta dan tamu",
            quantity: 100,
            status: InventoryStatus.TERSEDIA,
            pic: "Divisi Alat",
            location: "Gudang Utama",
            createdBy: alat.id,
        },
        {
            name: "Sound System Portable",
            description: "Speaker aktif 15 inch dengan mixer 8 channel",
            quantity: 2,
            status: InventoryStatus.RUSAK,
            pic: "Divisi Alat",
            location: "Bengkel Kampus",
            notes: "Sedang dalam perbaikan, estimasi selesai 1 minggu",
            createdBy: alat.id,
        },
    ];

    for (const item of inventoryItems) {
        await prisma.inventoryItem.create({ data: item });
    }

    console.log(`✅ Created ${inventoryItems.length} inventory items`);

    console.log("\n🎉 Seed completed successfully!");
    console.log("\n📋 Summary:");
    console.log(`   - Users: ${users.length}`);
    console.log(`   - Participants: ${participants.length}`);
    console.log(`   - Documents: ${documents.length}`);
    console.log(`   - News: ${newsItems.length}`);
    console.log(`   - Announcements: ${announcements.length}`);
    console.log(`   - Gallery Items: ${galleryItems.length}`);
    console.log(`   - Events: ${events.length}`);
    console.log(`   - Inventory Items: ${inventoryItems.length}`);
    console.log("\n🔐 Default password for all users: password123");
}

main()
    .catch((e) => {
        console.error("❌ Seed failed:", e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
