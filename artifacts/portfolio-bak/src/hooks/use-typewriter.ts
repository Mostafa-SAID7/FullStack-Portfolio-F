import { useState, useEffect } from 'react';

export function useTypewriter(words: string[], typingSpeed = 100, deletingSpeed = 50, pauseTime = 2000) {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    let ticker: ReturnType<typeof setTimeout>;
    
    const i = loopNum % words.length;
    const fullText = words[i];

    const tick = () => {
      if (isDeleting) {
        setText(fullText.substring(0, text.length - 1));
      } else {
        setText(fullText.substring(0, text.length + 1));
      }

      let speed = isDeleting ? deletingSpeed : typingSpeed;

      if (!isDeleting && text === fullText) {
        speed = pauseTime;
        setIsDeleting(true);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        speed = 500;
      }

      ticker = setTimeout(tick, speed);
    };

    ticker = setTimeout(tick, typingSpeed);

    return () => clearTimeout(ticker);
  }, [text, isDeleting, loopNum, words, typingSpeed, deletingSpeed, pauseTime]);

  return text;
}
