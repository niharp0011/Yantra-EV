import React, { useEffect, useState } from 'react';

const PHRASES = [
  'The Future of Urban Motion.',
  'Zero Emissions. Pure Thrill.',
  'Built for Indian Roads.',
];

export default function TypewriterHeadline({ className = '' }) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [text, setText] = useState(PHRASES[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = PHRASES[phraseIdx];
    const delay = deleting ? 36 : text === current ? 2100 : 58;

    const timer = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text.length === 0) {
        setDeleting(false);
        setPhraseIdx((i) => (i + 1) % PHRASES.length);
      } else if (deleting) {
        setText(current.slice(0, text.length - 1));
      } else {
        setText(current.slice(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, phraseIdx]);

  return (
    <h1 className={className}>
      <span>{text}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[0.88em] w-[3px] translate-y-[0.06em] bg-[#9E6B40] animate-pulse"
      />
    </h1>
  );
}
