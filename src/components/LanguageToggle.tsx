

type Lang = 'en' | 'am';

interface LanguageToggleProps {
    lang: Lang;
    setLang: (l: Lang) => void;
}

export default function LanguageToggle({ lang, setLang }: LanguageToggleProps) {
    return (
        <div className="lang-toggle" role="group" aria-label="Language switcher">
            <button
                className={`lang-btn${lang === 'en' ? ' active' : ''}`}
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
            >
                EN
            </button>
            <button
                className={`lang-btn${lang === 'am' ? ' active' : ''}`}
                onClick={() => setLang('am')}
                aria-pressed={lang === 'am'}
            >
                አማ
            </button>
        </div>
    );
}
