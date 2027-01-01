import React, { useEffect, useState } from 'react';
import { TELEGRAM_POPUP } from '../constants';

/**
 * TelegramDailyPopup - shown once per day on a visitor's first visit.
 * Rendered at the highest z-index so it sits above every ad placement
 * and can be clicked without ads disturbing the visitor.
 * A random image from TELEGRAM_POPUP.images is used each time it pops up,
 * lightly blurred so the picture is visible but soft.
 * Stays hidden until at least one image URL is configured.
 */

const STORAGE_KEY = 'quickchat_telegram_popup_last_shown';

const todayKey = (): string => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
};

const TelegramDailyPopup: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [image, setImage] = useState<string | null>(null);

  useEffect(() => {
    if (TELEGRAM_POPUP.images.length === 0) return;

    let lastShown: string | null = null;
    try {
      lastShown = localStorage.getItem(STORAGE_KEY);
    } catch {
      // Storage unavailable (private mode): still show once this session.
    }
    if (lastShown === todayKey()) return;

    const timer = setTimeout(() => {
      const images = TELEGRAM_POPUP.images;
      setImage(images[Math.floor(Math.random() * images.length)]);
      setVisible(true);
      try {
        localStorage.setItem(STORAGE_KEY, todayKey());
      } catch {
        // Ignore storage failures.
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  if (!visible || !image) return null;

  const close = () => {
    setVisible(false);
    window.dispatchEvent(new Event('telegram-popup-closed'));
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4"
      style={{ zIndex: 2147483647 }}
      role="dialog"
      aria-modal="true"
      aria-label="Join us on Telegram"
    >
      <div className="absolute inset-0 bg-black/70" onClick={close}></div>

      <div className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl animate-bounceIn">
        <button
          onClick={close}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center text-lg leading-none hover:bg-black/80 transition-colors"
        >
          <i className="fa-solid fa-xmark"></i>
        </button>

        <a
          href={TELEGRAM_POPUP.link}
          target="_blank"
          rel="noopener noreferrer"
          onClick={close}
          className="block"
        >
          <div className="overflow-hidden">
            <img
              src={image}
              alt="Join us on Telegram"
              className="w-full aspect-video object-cover scale-105"
              style={{ filter: 'blur(3px)' }}
            />
          </div>
        </a>

        <div className="p-5 text-center">
          <a
            href={TELEGRAM_POPUP.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="w-full bg-[#0088cc] hover:brightness-110 active:scale-[0.99] transition-all text-white font-bold py-3.5 px-6 rounded-xl flex items-center justify-center space-x-2 text-base"
          >
            <i className="fa-brands fa-telegram text-xl"></i>
            <span>Join on Telegram</span>
          </a>
          <button
            onClick={close}
            className="mt-3 text-sm text-gray-400 hover:text-gray-600 font-medium"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
};

export default TelegramDailyPopup;
