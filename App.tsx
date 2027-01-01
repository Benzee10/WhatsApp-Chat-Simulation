import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import LandingView from './components/LandingView';
import QuizView from './components/QuizView';
import ScanningView from './components/ScanningView';
import ResultView from './components/ResultView';
import RecentActivity from './components/RecentActivity';
import TelegramDailyPopup from './components/TelegramDailyPopup';
import AdsterraBanner from './ads/components/AdsterraBanner';
import { COUNTRIES } from './constants';
import { SupportedLanguage, detectLanguage } from './translations';
import { AdManager, ADS, canShowAd, recordAdImpression } from './ads';
import type { DirectLinkAd } from './ads/types';

type AppStep = 'landing' | 'quiz' | 'scanning' | 'result';


const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>('landing');
  const [selectedCountry, setSelectedCountry] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('quickchat_country');
      if (stored && COUNTRIES.some(c => c.code === stored)) {
        return stored;
      }
    }
    return COUNTRIES[0]?.code || 'ZA';
  });
  const [detectedCity, setDetectedCity] = useState<string | undefined>(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('quickchat_exact_city') || undefined;
    }
    return undefined;
  });
  const [lang, setLang] = useState<SupportedLanguage>(() => detectLanguage());
  const [userSelectedLangManually, setUserSelectedLangManually] = useState(false);

  const handleStartSearch = (country: string, _preference: string, city?: string) => {
    setSelectedCountry(country);
    if (city) {
      setDetectedCity(city);
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('quickchat_exact_city', city);
      }
    }
    setStep('quiz');
  };

  const handleQuizComplete = () => {
    setStep('scanning');
  };

  const handleScanComplete = () => {
    setStep('result');
  };

  const handleRegenerate = () => {
    // Optional direct-link ad slot on regenerate (disabled in ads/config.ts for now)
    const regenerateAd = ADS.find(
      (a): a is DirectLinkAd =>
        a.enabled &&
        a.type === 'direct-link' &&
        a.placement === 'regenerate' &&
        canShowAd(a.id, a.maxPerDay),
    );
    if (regenerateAd) {
      recordAdImpression(regenerateAd.id);
      window.open(regenerateAd.url, '_blank', 'noopener,noreferrer');
    }
    setStep('scanning');
  };

  const handleLanguageChange = (newLang: SupportedLanguage) => {
    setLang(newLang);
    setUserSelectedLangManually(true);
  };

  const countryData = COUNTRIES.find(c => c.code === selectedCountry) || COUNTRIES[0];
  const activeCity = detectedCity || countryData?.city || 'Johannesburg';

  return (
    <div className="flex flex-col min-h-screen relative overflow-x-hidden">
      <Header 
        city={activeCity} 
        lang={lang} 
        onSelectLang={handleLanguageChange} 
      />

      <main className="flex-grow flex items-center justify-center p-4 md:p-6">
        <div className="w-full max-w-md mx-auto">
          {step === 'landing' && (
            <LandingView 
              onStart={handleStartSearch} 
              onLocationDetected={(city, country) => {
                setDetectedCity(city);
                setSelectedCountry(country);
                if (!userSelectedLangManually) {
                  const detected = detectLanguage(country);
                  setLang(detected);
                }
              }}
              lang={lang}
            />
          )}

          {step === 'quiz' && (
            <QuizView onComplete={handleQuizComplete} lang={lang} />
          )}

          {step === 'scanning' && (
            <ScanningView onComplete={handleScanComplete} city={detectedCity} lang={lang} />
          )}

          {step === 'result' && (
            <ResultView 
              country={selectedCountry} 
              lang={lang}
              onRegenerate={handleRegenerate}
            />
          )}
        </div>
      </main>

      {/* Adsterra 728x90 banner */}
      <AdsterraBanner />


      {/* Social Proof Toasts */}
      <RecentActivity />

      {/* New Group Notification */}
      {/* Daily Telegram popup: first visit each day, above all ads */}
      <TelegramDailyPopup />

      {/* Global ads: pop-unders, social bars (all disabled in ads/config.ts for now) */}
      <AdManager placement="global" />

      {/* Sticky bottom banner slot (disabled in ads/config.ts for now) */}
      <div className="fixed bottom-0 inset-x-0 z-40 flex justify-center pointer-events-none">
        <div className="pointer-events-auto">
          <AdManager placement="sticky-bottom" />
        </div>
      </div>


      <Footer />
    </div>
  );
};

export default App;
