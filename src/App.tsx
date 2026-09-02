// src/App.tsx

import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import {
    SiReact,
    SiTypescript,
    SiVite,
    SiTailwindcss,
    SiFramer,
} from 'react-icons/si'
import {
    FaIcons,
    FaUserTie,
    FaUniversity,
    FaExternalLinkAlt,
    FaWhatsapp,
    FaMoon,
    FaSun,
    FaSearch,
    FaGithub,
    FaCopy,
    FaCheck,
} from 'react-icons/fa'
import type { IconType } from 'react-icons'
import './App.css'

interface Template {
    id: string
    title: string
    subtitle: string
    gitUrl: string
    techs: {
        icon: IconType
        name: string
        color: string
    }[]
}

const templates: Template[] = [
    {
        id: 'scorm-ready',
        title: 'Proyek Awal SCORM',
        subtitle:
            'Fondasi bersih dan siap pakai untuk membangun media pembelajaran interaktif berbasis SCORM.',
        gitUrl: 'https://github.com/hafidhi/scorm-ready',
        techs: [
            { icon: SiReact, name: 'React 19', color: 'text-cyan-500' },
            {
                icon: SiTypescript,
                name: 'TypeScript',
                color: 'text-blue-600 dark:text-blue-400',
            },
            { icon: SiVite, name: 'Vite', color: 'text-purple-500' },
            { icon: SiTailwindcss, name: 'Tailwind', color: 'text-sky-500' },
            { icon: SiFramer, name: 'Framer Motion', color: 'text-pink-500' },
            { icon: FaIcons, name: 'React Icons', color: 'text-emerald-500' },
        ],
    },
    {
        id: 'scorm-course',
        title: 'Proyek SCORM e-Learning',
        subtitle:
            'Template lengkap untuk media pembelajaran interaktif dengan pola intro, opening, how to use, slides & quiz bertahap, dan penutup.',
        gitUrl: 'https://github.com/hafidhi/slides-quiz-scorm',
        techs: [
            { icon: SiReact, name: 'React 19', color: 'text-cyan-500' },
            {
                icon: SiTypescript,
                name: 'TypeScript',
                color: 'text-blue-600 dark:text-blue-400',
            },
            { icon: SiVite, name: 'Vite', color: 'text-purple-500' },
            { icon: SiTailwindcss, name: 'Tailwind', color: 'text-sky-500' },
            { icon: SiFramer, name: 'Framer Motion', color: 'text-pink-500' },
            { icon: FaIcons, name: 'React Icons', color: 'text-emerald-500' },
        ],
    },
]

function App() {
    const [dark, setDark] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const [isScrolled, setIsScrolled] = useState(false)
    const [copiedTemplateId, setCopiedTemplateId] = useState<string | null>(
        null,
    )
    const scrollContainerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        document.documentElement.classList.toggle('dark', dark)
    }, [dark])

    const handleScroll = () => {
        if (scrollContainerRef.current) {
            setIsScrolled(scrollContainerRef.current.scrollTop > 0)
        }
    }

    const handleCopyGitClone = async (template: Template) => {
        const gitCloneCommand = `git clone ${template.gitUrl}.git`
        try {
            await navigator.clipboard.writeText(gitCloneCommand)
            setCopiedTemplateId(template.id)
            setTimeout(() => setCopiedTemplateId(null), 2000)
        } catch (error) {
            console.error('Gagal menyalin:', error)
        }
    }

    const filteredTemplates = templates.filter((template) => {
        const query = searchQuery.toLowerCase().trim()
        if (!query) return true
        return (
            template.title.toLowerCase().includes(query) ||
            template.subtitle.toLowerCase().includes(query) ||
            template.techs.some((tech) =>
                tech.name.toLowerCase().includes(query),
            )
        )
    })

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 text-slate-800 font-sans antialiased overflow-hidden dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 dark:text-slate-100">
            {/* Style untuk efek kilau dan scrollbar */}
            <style>{`
                @keyframes shimmer-text {
                    0% { background-position: 200% center; }
                    100% { background-position: -200% center; }
                }
                .shimmer-text {
                    background-size: 200% auto !important;
                    animation: shimmer-text 6s linear infinite;
                }
                @keyframes glass-shine {
                    0% { transform: translateX(-100%) rotate(45deg); }
                    100% { transform: translateX(100%) rotate(45deg); }
                }
                .glass-shine::after {
                    content: '';
                    position: absolute;
                    top: -50%;
                    left: -50%;
                    width: 200%;
                    height: 200%;
                    background: linear-gradient(
                        115deg,
                        transparent 30%,
                        rgba(255, 255, 255, 0.02) 40%,
                        rgba(255, 255, 255, 0.06) 50%,
                        rgba(255, 255, 255, 0.02) 60%,
                        transparent 70%
                    );
                    animation: glass-shine 8s linear infinite;
                    pointer-events: none;
                    z-index: 0;
                }
                /* Scrollbar halus untuk daftar template */
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(100, 116, 139, 0.4);
                    border-radius: 3px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(100, 116, 139, 0.6);
                }
                .dark .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(148, 163, 184, 0.4);
                }
            `}</style>

            {/* Toggle Dark Mode */}
            <motion.button
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                onClick={() => setDark(!dark)}
                className="fixed top-6 right-6 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-700 shadow-lg backdrop-blur-md transition-colors duration-300 hover:bg-white dark:border-slate-700 dark:bg-slate-800/80 dark:text-yellow-300 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Toggle dark mode"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
            >
                {dark ? (
                    <FaSun className="h-5 w-5" />
                ) : (
                    <FaMoon className="h-5 w-5" />
                )}
            </motion.button>

            {/* Background dekorasi halus */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
                <motion.div
                    className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl dark:bg-blue-500/10"
                    animate={{ y: [0, 20, 0], opacity: [0.5, 0.8, 0.5] }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
                <motion.div
                    className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl dark:bg-indigo-500/10"
                    animate={{ y: [0, -20, 0], opacity: [0.5, 0.8, 0.5] }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
            </div>

            <main className="relative z-10 flex min-h-screen items-center justify-center p-4 sm:p-6">
                <motion.section
                    initial={{ opacity: 0, y: 30, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="w-full max-w-6xl rounded-3xl border border-white/60 bg-white/70 shadow-xl shadow-blue-100/50 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-800/70 dark:shadow-slate-950/50 md:h-[calc(100vh-4rem)] md:max-h-[calc(100vh-4rem)] md:overflow-hidden"
                >
                    <div className="grid overflow-hidden rounded-3xl md:grid-cols-5 md:h-full">
                        {/* Bagian profil pengembang - sekarang di kiri (order-1) */}
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                                delay: 0.4,
                                duration: 0.6,
                                ease: 'easeOut',
                            }}
                            className="glass-shine relative flex flex-col justify-center overflow-hidden bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 p-6 text-white md:col-span-2 md:order-1 md:p-8 md:h-full"
                        >
                            {/* Pola dekorasi grid */}
                            <div className="pointer-events-none absolute inset-0 opacity-10">
                                <svg
                                    className="h-full w-full"
                                    viewBox="0 0 100 100"
                                    preserveAspectRatio="none"
                                >
                                    <defs>
                                        <pattern
                                            id="grid"
                                            width="10"
                                            height="10"
                                            patternUnits="userSpaceOnUse"
                                        >
                                            <path
                                                d="M 10 0 L 0 0 0 10"
                                                fill="none"
                                                stroke="white"
                                                strokeWidth="0.5"
                                            />
                                        </pattern>
                                    </defs>
                                    <rect
                                        width="100"
                                        height="100"
                                        fill="url(#grid)"
                                    />
                                </svg>
                            </div>

                            {/* Glow dekorasi */}
                            <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />
                            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl" />

                            {/* Konten profil */}
                            <div className="relative z-10 flex w-full flex-col">
                                {/* Header profil: foto + nama + NIP */}
                                <div className="flex flex-col items-center gap-5 md:flex-row md:items-center md:gap-6">
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{
                                            delay: 0.7,
                                            duration: 0.5,
                                        }}
                                        className="h-24 w-24 md:h-28 md:w-28 shrink-0 overflow-hidden rounded-full border-4 border-white/30 shadow-2xl backdrop-blur-md"
                                    >
                                        <img
                                            src="./tutor.png"
                                            alt="Muhammad Al Hafidhi"
                                            className="h-full w-full object-cover"
                                        />
                                    </motion.div>

                                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                                        <motion.h2
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{
                                                delay: 0.8,
                                                duration: 0.5,
                                            }}
                                            className="text-xl font-extrabold leading-tight drop-shadow-md md:text-2xl"
                                        >
                                            Muhammad Al Hafidhi, S.Kom., M.TI
                                        </motion.h2>
                                        <motion.p
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{
                                                delay: 0.9,
                                                duration: 0.5,
                                            }}
                                            className="mt-2 inline-block rounded-full bg-white/10 px-4 py-1 text-sm font-medium text-blue-50 backdrop-blur-md"
                                        >
                                            NIP 199207282014111002
                                        </motion.p>
                                    </div>
                                </div>

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1.0, duration: 0.5 }}
                                    className="my-5 h-px w-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
                                />

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1.1, duration: 0.5 }}
                                    className="w-full space-y-3"
                                >
                                    <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                                        <span className="rounded-xl bg-blue-400/20 p-2">
                                            <FaUserTie className="h-5 w-5 text-blue-100" />
                                        </span>
                                        <div>
                                            <p className="text-xs font-semibold uppercase tracking-wider text-blue-100/80">
                                                Peran
                                            </p>
                                            <p className="mt-1 text-sm font-semibold">
                                                Pengembang Teknologi
                                                Pembelajaran
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                                        <span className="rounded-xl bg-indigo-400/20 p-2">
                                            <FaUniversity className="h-5 w-5 text-indigo-100" />
                                        </span>
                                        <div>
                                            <p className="text-xs font-semibold uppercase tracking-wider text-blue-100/80">
                                                Instansi
                                            </p>
                                            <p className="mt-1 text-sm font-semibold leading-snug">
                                                Pusat Pendidikan dan Pelatihan
                                                Kepemimpinan dan Manajemen,
                                                Kementerian Keuangan
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Tombol aksi: WhatsApp & Lihat Karya Lain */}
                                <div className="mt-6 flex flex-col gap-3 md:flex-row md:gap-4">
                                    <motion.a
                                        href="https://wa.me/6282178563110?text=Halo%2C%20saya%20tertarik%20dengan%20proyek%20SCORM%20ini."
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{
                                            delay: 1.25,
                                            duration: 0.5,
                                        }}
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.97 }}
                                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-blue-800 shadow-lg transition-colors duration-300 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-white/60 md:w-auto"
                                    >
                                        <FaWhatsapp className="h-5 w-5 text-emerald-500" />
                                        Chat via WhatsApp
                                    </motion.a>

                                    <motion.a
                                        href="https://hafidhi.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{
                                            delay: 1.3,
                                            duration: 0.5,
                                        }}
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.97 }}
                                        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-bold text-white shadow-lg transition-colors duration-300 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/60 md:w-auto"
                                    >
                                        <FaExternalLinkAlt className="h-5 w-5" />
                                        Lihat Karya Lain
                                    </motion.a>
                                </div>

                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 1.4, duration: 0.5 }}
                                    className="mt-6 w-full border-t border-white/10 pt-3 text-xs text-blue-100/70"
                                >
                                    © {new Date().getFullYear()} Proyek Awal
                                    SCORM
                                </motion.div>
                            </div>
                        </motion.div>

                        {/* Bagian daftar template - sekarang di kanan (order-2) */}
                        <div
                            ref={scrollContainerRef}
                            onScroll={handleScroll}
                            className="flex flex-col p-6 md:col-span-3 md:order-2 md:p-10 md:h-full md:overflow-y-auto custom-scrollbar"
                        >
                            {/* Header sticky untuk badge, judul, deskripsi, dan pencarian */}
                            <div
                                className={`sticky top-0 z-20 transition-all duration-300 ${
                                    isScrolled
                                        ? 'bg-white/95 dark:bg-slate-800/95 backdrop-blur-md shadow-md shadow-blue-100/50 dark:shadow-blue-900/20 -mx-2 px-2 pt-2 pb-3 rounded-2xl'
                                        : 'bg-transparent'
                                }`}
                            >
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2, duration: 0.5 }}
                                    className="inline-flex items-center gap-2 self-start rounded-full bg-blue-100 px-4 py-1.5 text-sm font-medium text-blue-700 dark:bg-blue-500/20 dark:text-blue-300"
                                >
                                    <span className="h-2 w-2 rounded-full bg-blue-500" />
                                    Daftar Template SCORM
                                </motion.div>

                                <motion.h1
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.35, duration: 0.5 }}
                                    className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl dark:text-white"
                                >
                                    Pilih{' '}
                                    <motion.span
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{
                                            delay: 0.6,
                                            duration: 0.6,
                                        }}
                                        className="shimmer-text bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400"
                                    >
                                        Template
                                    </motion.span>
                                </motion.h1>

                                {/* Deskripsi - akan hilang saat scroll */}
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{
                                        opacity: isScrolled ? 0 : 1,
                                        y: isScrolled ? -10 : 0,
                                        height: isScrolled ? 0 : 'auto',
                                        marginTop: isScrolled ? 0 : 12,
                                    }}
                                    transition={{ duration: 0.3 }}
                                    className="mt-3 max-w-md text-lg text-slate-600 dark:text-slate-300 overflow-hidden"
                                >
                                    Unduh template siap pakai untuk membangun
                                    media pembelajaran interaktif berbasis
                                    SCORM.
                                </motion.p>

                                {/* Input Pencarian */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        delay: 0.55,
                                        duration: 0.5,
                                    }}
                                    className="mt-6 relative"
                                >
                                    <FaSearch className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
                                    <input
                                        type="text"
                                        placeholder="Cari template..."
                                        value={searchQuery}
                                        onChange={(e) =>
                                            setSearchQuery(e.target.value)
                                        }
                                        className="w-full rounded-full border border-slate-300 bg-white/80 px-5 py-3 pl-12 text-sm text-slate-700 placeholder-slate-400 shadow-sm backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-200 dark:placeholder-slate-500 dark:focus:border-blue-400"
                                    />
                                </motion.div>
                            </div>

                            {/* Daftar template - tampilan berubah saat scroll */}
                            <div
                                className={`mt-8 space-y-6 flex-1 transition-all duration-300 ${
                                    isScrolled ? 'space-y-4' : 'space-y-6'
                                }`}
                            >
                                {filteredTemplates.length > 0 ? (
                                    filteredTemplates.map((template, index) => (
                                        <motion.div
                                            key={template.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{
                                                delay: 0.65 + index * 0.1,
                                                duration: 0.5,
                                            }}
                                            className={`rounded-2xl border border-slate-200/80 bg-white/80 shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-blue-100 dark:border-slate-700 dark:bg-slate-900/60 dark:hover:shadow-blue-900/30 ${
                                                isScrolled ? 'p-4' : 'p-6'
                                            }`}
                                        >
                                            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                                <div className="flex-1">
                                                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                                                        {template.title}
                                                    </h2>
                                                    <p
                                                        className={`mt-2 text-sm text-slate-600 dark:text-slate-300 ${
                                                            isScrolled
                                                                ? 'line-clamp-2'
                                                                : ''
                                                        }`}
                                                    >
                                                        {template.subtitle}
                                                    </p>
                                                </div>
                                                {/* Tombol aksi: GitHub & Salin Git Clone (sekarang sebaris, ikon saja) */}
                                                <div className="flex flex-row gap-2 sm:shrink-0 sm:items-start">
                                                    <motion.a
                                                        href={template.gitUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        whileHover={{
                                                            scale: 1.1,
                                                        }}
                                                        whileTap={{
                                                            scale: 0.9,
                                                        }}
                                                        className="group relative inline-flex items-center justify-center h-10 w-10 rounded-full bg-slate-800 text-white shadow-lg transition-colors duration-300 hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:bg-slate-700 dark:hover:bg-slate-600"
                                                    >
                                                        <FaGithub className="h-4 w-4" />
                                                        <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-800 dark:bg-slate-700 px-2 py-1 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 pointer-events-none">
                                                            Buka GitHub
                                                        </span>
                                                    </motion.a>
                                                    <motion.button
                                                        onClick={() =>
                                                            handleCopyGitClone(
                                                                template,
                                                            )
                                                        }
                                                        whileHover={{
                                                            scale: 1.1,
                                                        }}
                                                        whileTap={{
                                                            scale: 0.9,
                                                        }}
                                                        className="group relative cursor-pointer inline-flex items-center justify-center h-10 w-10 rounded-full border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 shadow-sm transition-colors duration-300 hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400"
                                                    >
                                                        {copiedTemplateId ===
                                                        template.id ? (
                                                            <FaCheck className="h-4 w-4 text-emerald-500" />
                                                        ) : (
                                                            <FaCopy className="h-4 w-4" />
                                                        )}
                                                        <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-800 dark:bg-slate-700 px-2 py-1 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 pointer-events-none">
                                                            {copiedTemplateId ===
                                                            template.id
                                                                ? 'Tersalin!'
                                                                : 'Salin Git Clone'}
                                                        </span>
                                                    </motion.button>
                                                </div>
                                            </div>

                                            {/* Teknologi yang digunakan */}
                                            <div className="mt-5">
                                                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                                    Dibangun dengan
                                                </h3>
                                                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                                                    {template.techs.map(
                                                        (tech) => (
                                                            <div
                                                                key={tech.name}
                                                                className="group flex items-center gap-2 rounded-lg border border-slate-200/80 bg-white/80 p-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-100 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:shadow-blue-900/30"
                                                            >
                                                                <tech.icon
                                                                    className={`h-6 w-6 shrink-0 ${tech.color} transition-transform duration-300 group-hover:scale-110`}
                                                                />
                                                                <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                                                                    {tech.name}
                                                                </span>
                                                            </div>
                                                        ),
                                                    )}
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-8 text-center text-slate-500 dark:border-slate-600 dark:bg-slate-800/60 dark:text-slate-400"
                                    >
                                        Tidak ada template ditemukan.
                                    </motion.div>
                                )}
                            </div>
                        </div>
                    </div>
                </motion.section>
            </main>
        </div>
    )
}

export default App
