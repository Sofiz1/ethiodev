import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
    Phone, Linkedin, Send, Mail, MapPin,
    CheckCircle2, Loader2, Code2,
} from 'lucide-react';

type Lang = 'en' | 'am';

// ─── YOUR EMAILJS KEYS ───────────────────────────────────────────────────────
// 1. Go to https://www.emailjs.com/ and create a free account
// 2. Add a Gmail email service → get SERVICE_ID
// 3. Create an email template → get TEMPLATE_ID  
// 4. Copy your public key from Account → get PUBLIC_KEY
// Replace the values below with your own from the EmailJS dashboard.
const EMAILJS_SERVICE_ID = 'service_zx16qxn';
const EMAILJS_TEMPLATE_ID = 'template_8z3t2db';
const EMAILJS_PUBLIC_KEY = 'PQ6nZ-FYec9zIZjN2';
// ─────────────────────────────────────────────────────────────────────────────

const content = {
    en: {
        sectionTitle: 'Get in the',
        highlight: 'Matrix',
        subtitle: 'Ready to build something extraordinary? Reach out directly or send a message.',
        formTitle: 'Send a Message',
        nameLabel: 'Your Name',
        namePlaceholder: 'Full Name',
        emailLabel: 'Email Address',
        emailPlaceholder: 'your@email.com',
        subjectLabel: 'Service Type',
        subjectOptions: ['Fullstack Development', 'AI Automation & Agents', 'Mobile App Development', 'UI/UX Design & Prototyping', 'Other'],
        messageLabel: 'Your Message',
        messagePlaceholder: 'Tell me about your project...',
        submitBtn: 'Send Message',
        sending: 'Sending...',
        successTitle: 'Message Sent!',
        successMsg: 'Thank you! I\'ll get back to you within 24 hours.',
        directConnect: 'Let\'s Connect',
        directSub: 'Pick your preferred channel below.',
        location: 'Addis Ababa, Ethiopia',
    },
    am: {
        sectionTitle: 'ወደ',
        highlight: 'Matrix ግቡ',
        subtitle: 'ልዩ ነገር ለመሥራት ዝግጁ ነዎት? ቀጥታ ያናግሩን ወይም ቅፁን ይሙሉ።',
        formTitle: 'መልዕክት ላኩ',
        nameLabel: 'ስምዎ',
        namePlaceholder: 'ሙሉ ስምዎ',
        emailLabel: 'ኢሜይል',
        emailPlaceholder: 'your@email.com',
        subjectLabel: 'አገልግሎት ዓይነት',
        subjectOptions: ['ፉልስታክ ዲቨሎፕመንት', 'የ AI ኦቶሜሽን', 'ሞባይል ፕሮግራም', 'UI/UX ዲዛይን', 'ሌላ'],
        messageLabel: 'መልዕክትዎ',
        messagePlaceholder: 'ፕሮጀክቶን ይግለጹ...',
        submitBtn: 'መልዕክት ላክ',
        sending: 'እየተላከ...',
        successTitle: 'ተልኳል!',
        successMsg: 'አመሰግናለሁ! ውስጥ 24 ሰዓት ምላሽ እሰጣለሁ።',
        directConnect: 'ያናግሩን',
        directSub: 'ከዚህ በታች ያሉ ቻናሎችን ይምረጡ።',
        location: 'አዲስ አበባ፣ ኢትዮጵያ',
    },
};

const socialLinks = [
    {
        Icon: Phone,
        label: 'Phone / WhatsApp',
        value: '0911418196',
        href: 'tel:+251911418196',
        color: '#25D366',
        bg: '#25D36618',
        border: '#25D36640',
    },
    {
        Icon: Linkedin,
        label: 'LinkedIn',
        value: 'sofonias-hagos',
        href: 'https://www.linkedin.com/in/sofonias-hagos',
        color: '#0077B5',
        bg: '#0077B518',
        border: '#0077B540',
    },
    {
        Icon: Send,
        label: 'Telegram',
        value: '@sofizhag',
        href: 'https://t.me/sofizhag',
        color: '#2CA5E0',
        bg: '#2CA5E018',
        border: '#2CA5E040',
    },
    {
        Icon: Mail,
        label: 'Email',
        value: 'sofoniashagos4@gmail.com',
        href: 'mailto:sofoniashagos4@gmail.com',
        color: '#EA4335',
        bg: '#EA433518',
        border: '#EA433540',
    },
];



interface ContactProps { lang: Lang; }

export default function Contact({ lang }: ContactProps) {
    const t = content[lang];
    const ref = useRef<HTMLDivElement>(null);
    const formRef = useRef<HTMLFormElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!formRef.current) return;
        setStatus('sending');

        try {
            await emailjs.sendForm(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                formRef.current,
                EMAILJS_PUBLIC_KEY
            );
            setStatus('success');
        } catch (err) {
            console.error(err);
            setStatus('error');
        }
    };

    const containerVars = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.1 } },
    };

    const itemVars = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
    };

    return (
        <section className="contact-section" id="contact" ref={ref}>
            <div className="container">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">
                        {t.sectionTitle} <span className="text-gradient">{t.highlight}</span>
                    </h2>
                    <p className="section-subtitle">{t.subtitle}</p>
                </motion.div>

                <div className="contact-grid">
                    {/* ── Left: Social Links ── */}
                    <motion.div variants={containerVars} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
                        <h3 className="contact-info-title">{t.directConnect}</h3>
                        <p className="contact-info-sub">{t.directSub}</p>

                        <div className="social-links">
                            {socialLinks.map((link, i) => {
                                const { Icon } = link;
                                return (
                                    <motion.a
                                        key={i}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="social-link"
                                        variants={itemVars}
                                        whileHover={{ x: 8, boxShadow: `0 4px 20px ${link.color}25` }}
                                        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                                    >
                                        <div className="social-link-icon" style={{ background: link.bg, border: `1px solid ${link.border}`, color: link.color }}>
                                            <Icon size={20} strokeWidth={2} />
                                        </div>
                                        <div className="social-link-text">
                                            <span style={{ fontWeight: 600 }}>{link.label}</span>
                                            <small>{link.value}</small>
                                        </div>
                                        <Send size={14} style={{ marginLeft: 'auto', color: 'var(--text-secondary)' }} />
                                    </motion.a>
                                );
                            })}
                        </div>

                        {/* Location */}
                        <motion.div
                            className="location-badge"
                            variants={itemVars}
                            style={{ marginTop: '2rem' }}
                        >
                            <MapPin size={16} style={{ flexShrink: 0 }} />
                            {t.location} 🇪🇹
                        </motion.div>
                    </motion.div>

                    {/* ── Right: Mail Form ── */}
                    <motion.div
                        className="glass-card"
                        initial={{ opacity: 0, y: 40 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.15 }}
                    >
                        <AnimatePresence mode="wait">
                            {status === 'success' ? (
                                <motion.div
                                    key="success"
                                    className="form-success-state"
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0.8, opacity: 0 }}
                                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                                >
                                    <motion.div
                                        className="success-icon-wrap"
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ delay: 0.2, type: 'spring', stiffness: 400, damping: 15 }}
                                    >
                                        <CheckCircle2 size={56} strokeWidth={1.5} style={{ color: 'var(--accent-cyan)' }} />
                                    </motion.div>
                                    <motion.h3
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4 }}
                                        style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '1.5rem', marginBottom: '0.5rem' }}
                                    >
                                        {t.successTitle}
                                    </motion.h3>
                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.5 }}
                                        style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}
                                    >
                                        {t.successMsg}
                                    </motion.p>
                                </motion.div>
                            ) : (
                                <motion.form
                                    key="form"
                                    ref={formRef}
                                    onSubmit={handleSubmit}
                                    initial={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                >
                                    <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '1.3rem', marginBottom: '1.5rem' }}>
                                        {t.formTitle}
                                    </h3>

                                    {/* Name + Email row */}
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">{t.nameLabel}</label>
                                            <input name="from_name" type="text" className="form-input" placeholder={t.namePlaceholder} required />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">{t.emailLabel}</label>
                                            <input name="from_email" type="email" className="form-input" placeholder={t.emailPlaceholder} required />
                                        </div>
                                    </div>

                                    {/* Service */}
                                    <div className="form-group">
                                        <label className="form-label">{t.subjectLabel}</label>
                                        <div className="custom-select-wrapper">
                                            <select name="service" className="form-select animated-select" required defaultValue="">
                                                <option value="" disabled>Select a service...</option>
                                                {t.subjectOptions.map((opt, i) => (
                                                    <option key={i} value={opt}>{opt}</option>
                                                ))}
                                            </select>
                                            <div className="select-icon">
                                                <Code2 size={14} />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Message */}
                                    <div className="form-group">
                                        <label className="form-label">{t.messageLabel}</label>
                                        <textarea name="message" className="form-textarea" placeholder={t.messagePlaceholder} required />
                                    </div>

                                    <motion.button
                                        type="submit"
                                        className="btn btn-primary submit-btn"
                                        whileHover={{ scale: status === 'sending' ? 1 : 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        disabled={status === 'sending'}
                                    >
                                        {status === 'sending' ? (
                                            <>
                                                <Loader2 size={18} className="spin-icon" />
                                                {t.sending}
                                            </>
                                        ) : (
                                            <>
                                                <Send size={18} />
                                                {t.submitBtn}
                                            </>
                                        )}
                                    </motion.button>

                                    {status === 'error' && (
                                        <p style={{ color: '#ef4444', fontSize: '0.85rem', marginTop: '0.75rem', textAlign: 'center' }}>
                                            Something went wrong. Please try WhatsApp or Email directly.
                                        </p>
                                    )}
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
