import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Code2, Cpu, Smartphone } from 'lucide-react';
import Toggle from './Toggle';
import LanguageToggle from './LanguageToggle';
import logoImg from '../assets/logo.png';

type Lang = 'en' | 'am';

const content = {
    en: {
        navLinks: ['Services', 'Process', 'Contact'],
        navHrefs: ['#services', '#process', '#contact'],
        badge: 'FULLSTACK DEVELOPER & AI ENGINEER',
        title1: 'Bridging',
        title2: 'Innovation',
        title3: 'with Ethiopian',
        title4: 'Excellence',
        sub: 'Premium digital solutions — powerful web apps, AI integrations, and elite user experiences crafted from Addis Ababa to the world.',
        cta1: 'Start a Project →',
        cta2: 'Explore Services',
        statsLabel: ['Projects Built', 'Technologies', 'Clients', 'Coffee Cups'],
        statsVal: ['30+', '15+', '12+', '∞'],
    },
    am: {
        navLinks: ['አገልግሎቶች', 'ሂደት', 'ያግኙን'],
        navHrefs: ['#services', '#process', '#contact'],
        badge: 'ፉልስታክ ዲቨሎፐር እና AI ኢንጂነር',
        title1: 'ፈጠራን',
        title2: 'ማስተሳሰር',
        title3: 'ከኢትዮጵያ',
        title4: 'ብቃት ጋር',
        sub: 'ምርጥ ዲጂታል መፍትሄዎች — ኃይለኛ ድር ፕሮጀክቶች፣ AI ውህደት እና ልዩ ተጠቃሚ ተሞክሮዎች።',
        cta1: 'ፕሮጀክት ጀምር →',
        cta2: 'አገልግሎቶች ይዩ',
        statsLabel: ['የተሰሩ ፕሮጀክቶች', 'ቴክኖሎጂዎች', 'ደንበኞች', 'የጀበና ቡናዎች'],
        statsVal: ['30+', '15+', '12+', '∞'],
    },
};

// Floating tag items that rotate in 3D around the hero
const floatingTags = [
    { label: 'React', icon: <Code2 size={14} />, angle: 0 },
    { label: 'Node.js', icon: <Cpu size={14} />, angle: 72 },
    { label: 'Python', icon: <Code2 size={14} />, angle: 144 },
    { label: 'Mobile', icon: <Smartphone size={14} />, angle: 216 },
    { label: 'AI/ML', icon: <Cpu size={14} />, angle: 288 },
];

interface HeaderProps {
    lang: Lang;
    setLang: (l: Lang) => void;
}

export default function Header({ lang, setLang }: HeaderProps) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const t = content[lang];

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const onResize = () => { if (window.innerWidth > 768) setMenuOpen(false); };
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
    };

    return (
        <>
            {/* Ambient Grid */}
            <div className="grid-overlay" />
            <div className="orb orb-1" />
            <div className="orb orb-2" />
            <div className="orb orb-3" />

            {/* 3D floating geometric background */}
            <div className="geo-scene" aria-hidden="true">
                <div className="geo-ring ring-1" />
                <div className="geo-ring ring-2" />
                <div className="geo-ring ring-3" />
                <div className="geo-cube cube-1" />
                <div className="geo-cube cube-2" />
                <div className="geo-cube cube-3" />
                <div className="geo-dot-grid" />
            </div>

            {/* Navbar */}
            <motion.nav
                className={`navbar${scrolled ? ' scrolled' : ''}`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="container nav-content">
                    <a href="#" className="logo">
                        <img src={logoImg} alt="ETHIO DEV MATRIX" className="logo-img" />
                        <span>ETHIO<span style={{ color: 'var(--accent-cyan)' }}>DEV</span></span>
                    </a>

                    <ul className="nav-links">
                        {t.navLinks.map((link, i) => (
                            <li key={i}>
                                <a href={t.navHrefs[i]} className="nav-link-item">{link}</a>
                            </li>
                        ))}
                    </ul>

                    <div className="nav-controls">
                        <LanguageToggle lang={lang} setLang={setLang} />
                        <Toggle />
                        <button
                            className={`hamburger${menuOpen ? ' open' : ''}`}
                            aria-label="Toggle menu"
                            onClick={() => setMenuOpen(v => !v)}
                        >
                            {menuOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Drawer */}
            <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
                {t.navLinks.map((link, i) => (
                    <a
                        key={i}
                        href={t.navHrefs[i]}
                        className="nav-link-item mobile-nav-link"
                        onClick={() => setMenuOpen(false)}
                    >
                        {link}
                    </a>
                ))}
            </div>

            {/* Hero */}
            <section className="hero-section">
                <div className="container">
                    <motion.div
                        className="hero-content"
                        initial="hidden"
                        animate="visible"
                        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.13, delayChildren: 0.2 } } }}
                    >
                        {/* Badge */}
                        <motion.div className="hero-badge" variants={itemVariants}>
                            {t.badge}
                        </motion.div>

                        {/* Title */}
                        <motion.h1 className="hero-title" variants={itemVariants}>
                            {t.title1}&nbsp;
                            <span className="text-gradient">{t.title2}</span>
                            <br />
                            {t.title3}&nbsp;
                            <span className="text-gradient">{t.title4}</span>
                        </motion.h1>

                        {/* Subtitle */}
                        <motion.p className="hero-sub" variants={itemVariants}>
                            {t.sub}
                        </motion.p>

                        {/* Floating Tech Tags */}
                        <motion.div className="tech-tags" variants={itemVariants}>
                            {floatingTags.map((tag, i) => (
                                <span key={i} className="tech-tag">
                                    {tag.icon}
                                    {tag.label}
                                </span>
                            ))}
                        </motion.div>

                        {/* CTAs */}
                        <motion.div className="hero-cta" variants={itemVariants}>
                            <a href="#contact" className="btn btn-primary">{t.cta1}</a>
                            <a href="#services" className="btn btn-outline">{t.cta2}</a>
                        </motion.div>

                        {/* Stats */}
                        <motion.div className="stats-bar" variants={itemVariants}>
                            {t.statsVal.map((val, i) => (
                                <div className="stat-item" key={i}>
                                    <div className="stat-number">{val}</div>
                                    <div className="stat-label">{t.statsLabel[i]}</div>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
