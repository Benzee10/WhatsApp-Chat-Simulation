import React, { useEffect, useRef } from 'react';

/**
 * AdsterraBanner - 728x90 iframe banner (key 21fc2a87277a3f1a11b4bae6ebe8e4ae).
 * Injects atOptions + the network script once, scaled down on phones
 * via the .adsterra-banner CSS in index.html.
 */
const AdsterraBanner: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const injectedRef = useRef(false);

  useEffect(() => {
    if (injectedRef.current || !ref.current) return;
    injectedRef.current = true;

    (window as unknown as { atOptions: unknown }).atOptions = {
      key: '21fc2a87277a3f1a11b4bae6ebe8e4ae',
      format: 'iframe',
      height: 90,
      width: 728,
      params: {},
    };

    const script = document.createElement('script');
    script.setAttribute('data-cfasync', 'false');
    script.src =
      'https://brijmohan.org/22/21fc2a87277a3f1a11b4bae6ebe8e4ae';
    ref.current.appendChild(script);
  }, []);

  return (
    <div className="adsterra-banner-wrap flex justify-center overflow-hidden my-2">
      <div ref={ref} className="adsterra-banner"></div>
    </div>
  );
};

export default AdsterraBanner;
