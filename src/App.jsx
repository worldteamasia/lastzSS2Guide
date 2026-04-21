import React from 'react';
import { useTranslation } from 'react-i18next';
import LanguageSelector from './components/LanguageSelector';
import GuideCard from './components/GuideCard';
import './App.css';

function App() {
  const { t, i18n } = useTranslation();

  // The parsed JSON has a root key "title" and "sections" (array)
  // Retrieve the whole object
  const title = t('title', { returnObjects: true });
  const sections = t('sections', { returnObjects: true });

  // Safety check, in case it's not loaded correctly
  const titleDisplay = typeof title === 'string' ? title : "Last Z Season 2 Guide";
  const sectionsArray = Array.isArray(sections) ? sections : [];

  return (
    <div className="app-container">

      <header className="app-header glass">
        <div className="header-content">
          <div className="logo-area">
            <span className="crystal-icon">❄️</span>
            <h1>Last Z : Everfrost Era Completed Guide</h1>
          </div>
          <LanguageSelector />
        </div>
      </header>

      <main className="main-content">
        <div className="title-section text-center">
          <h1 className="main-title">{titleDisplay}</h1>
          <p className="subtitle">Survival & Strategy Guide</p>
        </div>

        <div className="cards-grid">
          {sectionsArray.map((section, index) => (
            <GuideCard key={index} index={index + 1} content={section} />
          ))}
        </div>
      </main>

      <footer className="glass">
        <p><strong>Last Z : Everfrost Era Completed Guide</strong></p>
        <p>{t('footerAuth')}</p>
      </footer>
    </div>
  );
}

export default App;
