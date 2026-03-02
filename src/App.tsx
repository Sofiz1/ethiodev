import { useState } from 'react';
import Header from './components/Header';
import Features from './components/Features';
import Process from './components/Process';
import Contact from './components/Contact';
import { motion } from 'framer-motion';

type Lang = 'en' | 'am';

const footerContent = {
    en: 'Designed & Built By Sofiz-hag in Addis Ababa, Ethiopia 🇪🇹',
    am: 'በሶፊዝ-ሀግ ተሠርቶ ተዘጋጅቷል — አዲስ አበባ፣ ኢትዮጵያ 🇪🇹',
};

function App() {
    const [lang, setLang] = useState<Lang>('en');

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Header lang={lang} setLang={setLang} />
            <main style={{ flex: 1 }}>
                <Features lang={lang} />
                <Process lang={lang} />
                <Contact lang={lang} />
            </main>
            <motion.footer
                className="footer"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
            >
                <div className="container">
                    <p>© {new Date().getFullYear()} ETHIO DEV MATRIX. {footerContent[lang]}</p>
                </div>
            </motion.footer>
        </div>
    );
}

export default App;
