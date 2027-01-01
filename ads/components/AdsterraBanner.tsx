import React, { useEffect, useRef, useState } from 'react';

/**
 * AdsterraBanner - 728x90 iframe banner (key 21fc2a87277a3f1a11b4bae6ebe8e4ae).
 * Rendered inside an iframe srcDoc so the network script's document.write
 * works. Scales to fill the container width; on phones it keeps a minimum
 * scale so the ad stays big and readable, cropping the sides instead of
 * shrinking to a thin strip.
 */
const BANNER_HTML = `<!DOCTYPE html><html><head><style>body{margin:0;padding:0;overflow:hidden}</style></head><body><script>atOptions={'key':'21fc2a87277a3f1a11b4bae6ebe8e4ae','format':'iframe','height':90,'width':728,'params':{}};</script><script data-cfasync="false" src="https://brijmohan.org/22/21fc2a87277a3f1a11b4bae6ebe8e4ae"></script></body></html>`;

const AdsterraBanner: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const update = () => {
      const width = wrapRef.current?.clientWidth || 728;
      // Fill the width; never shrink below 0.72 so it stays full on phones.
      setScale(Math.min(1.25, Math.max(0.72, width / 728)));
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return (
    <div
      ref={wrapRef}
      className="w-full flex justify-center overflow-hidden my-2"
      style={{ height: Math.round(90 * scale) }}
    >
      <iframe
        title="Advertisement"
        srcDoc={BANNER_HTML}
        width={728}
        height={90}
        scrolling="no"
        frameBorder={0}
        style={{
          border: 0,
          overflow: 'hidden',
          flexShrink: 0,
          transform: `scale(${scale})`,
          transformOrigin: 'top center',
        }}
      />
    </div>
  );
};

export default AdsterraBanner;
