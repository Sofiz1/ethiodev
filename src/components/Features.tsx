import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Bot, Smartphone, Palette } from 'lucide-react';

type Lang = 'en' | 'am';

interface Service {
    icon: JSX.Element;
    title: string;
    description: string;
    tag: string;
}

const content: Record<Lang, { sectionTitle: string; highlight: string; subtitle: string; services: Service[] }> = {
    en: {
        sectionTitle: 'What I',
        highlight: 'Build',
        subtitle: 'Full-spectrum solutions from backend APIs to pixel-perfect frontends, AI integrations, and mobile apps.',
        services: [
            {
                icon: <Code2 size={28} />,
                title: 'Fullstack Development',
                description: 'End-to-end web apps with React, Node.js, TypeScript, and PostgreSQL/MongoDB. Scalable REST/GraphQL APIs and CI/CD pipelines.',
                tag: 'React · Node.js · TypeScript',
            },
            {
                icon: <Bot size={28} />,
                title: 'AI Automation & Integrations',
                description: 'Intelligent AI agents, chatbots, and automated workflows. Leverage LLMs to automate tasks and scale operations 24/7.',
                tag: 'OpenAI · Python · LangChain',
            },
            {
                icon: <Smartphone size={28} />,
                title: 'Mobile App Development',
                description: 'Beautiful, high-performance cross-platform apps built with Flutter & Dart. One codebase — runs natively on iOS and Android with smooth 60fps animations.',
                tag: 'Flutter · Dart · iOS/Android',
            },
            {
                icon: <Palette size={28} />,
                title: 'UI/UX Design & Prototyping',
                description: 'Figma prototypes, design systems, and responsive implementations. Pixel-perfect designs that convert visitors into customers.',
                tag: 'Figma · CSS · Framer Motion',
            },
        ],
    },
    am: {
        sectionTitle: 'ምን',
        highlight: 'እሠራለሁ',
        subtitle: 'ከባክ-ኤንድ APIs እስከ ፉሮንት-ኤንድ ዲዛይን፣ AI አውቶሜሽን እና ሞባይል ፕሮግራሞች።',
        services: [
            { icon: <Code2 size={28} />, title: 'ፉልስታክ ዲቨሎፕመንት', description: 'React, Node.js ተጠቅሞ ሙሉ ድር ፕሮጀክቶችን ማዘጋጀት።', tag: 'React · Node.js' },
            { icon: <Bot size={28} />, title: 'የ AI ኦቶሜሽን', description: 'AI ኤጀንቶች እና ቻትቦቶች ለዕለት ሥራ አውቶሜሽን።', tag: 'OpenAI · Python' },
            { icon: <Smartphone size={28} />, title: 'ሞባይል ፕሮግራም ልማት', description: 'Flutter & Dart ሥርዓት iOS/Android ሊሰሩ የሚችሉ ፕሮግራሞችን ማዘጋጀት።', tag: 'Flutter · Dart · iOS/Android' },
            { icon: <Palette size={28} />, title: 'UI/UX ዲዛይን', description: 'Figma ፕሮቶታይፕ እና responsive UI ዲዛይን።', tag: 'Figma · CSS' },
        ],
    },
};

interface FeaturesProps { lang: Lang; }

export default function Features({ lang }: FeaturesProps) {
    const t = content[lang];
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section className="services-section" id="services" ref={ref}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                >
                    <h2 className="section-title">
                        {t.sectionTitle} <span className="text-gradient">{t.highlight}</span>
                    </h2>
                    <p className="section-subtitle">{t.subtitle}</p>
                </motion.div>

                <div className="services-grid">
                    {t.services.map((service, i) => (
                        <motion.div
                            key={i}
                            className="glass-card service-card"
                            initial={{ opacity: 0, y: 50 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: i * 0.12, duration: 0.6, ease: 'easeOut' }}
                            whileHover={{ scale: 1.03, y: -8 }}
                        >
                            <div className="service-icon">{service.icon}</div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-description">{service.description}</p>
                            <span className="service-tag">{service.tag}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
