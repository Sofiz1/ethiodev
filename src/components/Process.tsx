import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

type Lang = 'en' | 'am';

interface ProcessStep {
    title: string;
    desc: string;
}

const content: Record<Lang, { sectionTitle: string; highlight: string; subtitle: string; steps: ProcessStep[] }> = {
    en: {
        sectionTitle: 'How I',
        highlight: 'Work',
        subtitle: 'A proven process, from first conversation to final deployment.',
        steps: [
            { title: 'Discovery', desc: 'We define goals, scope, and timeline. I listen deeply to understand your vision.' },
            { title: 'Design', desc: 'Wireframes, prototypes & design systems crafted with your users in mind.' },
            { title: 'Build', desc: 'Clean, scalable code. Regular check-ins keep you in the loop at every milestone.' },
            { title: 'Launch', desc: 'Testing, deployment, CI/CD setup, and post-launch support you can count on.' },
        ],
    },
    am: {
        sectionTitle: 'እንዴት',
        highlight: ' ነው  የምሰራው',
        subtitle: 'ከመጀመሪያ ምክክር እስከ ማስጀመሪያ — ፍፁም ሂደት።',
        steps: [
            { title: 'ግኝት', desc: 'ዓላማ፣ ወሰን እና ጊዜ ሰሌዳ ይወስናሉ።' },
            { title: 'ዲዛይን', desc: 'ዊርፍሬሞች፣ ፕሮቶታይፕ እና ዲዛይን ሲስተም።' },
            { title: 'መሥራት', desc: 'ንፁህ፣ ሊሰፋ የሚችል code። ሁሉም ደረጃ ዝምድናዎ ይቀጥሉ።' },
            { title: 'ማስጀመር', desc: 'ሙከራ፣ deployment እና ከማስጀመሪያ በኋላ ድጋፍ።' },
        ],
    },
};

interface ProcessProps { lang: Lang; }

export default function Process({ lang }: ProcessProps) {
    const t = content[lang];
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section className="process-section" id="process" ref={ref}>
            <div className="container">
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

                <div className="process-grid" ref={ref}>
                    {t.steps.map((step, i) => (
                        <motion.div
                            key={i}
                            className="process-card glass-card"
                            initial={{ opacity: 0, y: 40 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: i * 0.15, duration: 0.6 }}
                            whileHover={{ scale: 1.04, y: -6 }}
                        >
                            <div className="process-step-number">
                                {String(i + 1).padStart(2, '0')}
                            </div>
                            <h4 className="process-title">{step.title}</h4>
                            <p className="process-desc">{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
