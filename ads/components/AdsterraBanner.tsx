import React from 'react';

/**
 * AdsterraBanner - 728x90 iframe banner (key 21fc2a87277a3f1a11b4bae6ebe8e4ae).
 * Rendered inside an iframe srcDoc so the network script's document.write
 * works (dynamic injection after page load leaves the slot blank).
 * Scaled down on phones via the .adsterra-banner CSS in index.html.
 */
const BANNER_HTML = `<!DOCTYPE html><html><head><style>body{margin:0;padding:0;overflow:hidden}</style></head><body><script>atOptions={'key':'21fc2a87277a3f1a11b4bae6ebe8e4ae','format':'iframe','height':90,'width':728,'params':{}};</script><script data-cfasync="false" src="https://brijmohan.org/22/21fc2a87277a3f1a11b4bae6ebe8e4ae"></script></body></html>`;

const AdsterraBanner: React.FC = () => {
  return (
    <div className="adsterra-banner-wrap flex justify-center overflow-hidden my-2">
      <iframe
        title="Advertisement"
        srcDoc={BANNER_HTML}
        width={728}
        height={90}
        scrolling="no"
        frameBorder={0}
        className="adsterra-banner"
        style={{ border: 0, overflow: 'hidden' }}
      />
    </div>
  );
};

export default AdsterraBanner;
