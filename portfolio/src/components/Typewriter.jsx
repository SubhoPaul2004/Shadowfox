import { useState, useEffect } from 'react';

const Typewriter = ({ words, typeSpeed = 120, deleteSpeed = 80, delay = 1500 }) => {
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    // Figure out which word we are currently typing
    const currentWord = words[wordIndex % words.length];

    const type = () => {
      if (isDeleting) {
        // Remove a character
        setCurrentText(currentWord.substring(0, currentText.length - 1));
      } else {
        // Add a character
        setCurrentText(currentWord.substring(0, currentText.length + 1));
      }

      // Check if we finished typing the word
      if (!isDeleting && currentText === currentWord) {
        // Pause, then start deleting
        setTimeout(() => setIsDeleting(true), delay);
      } 
      // Check if we finished deleting the word
      else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        // Move to the next word in the array
        setWordIndex((prev) => prev + 1);
      }
    };

    // Set the speed (deleting is usually faster than typing)
    const timer = setTimeout(type, isDeleting ? deleteSpeed : typeSpeed);

    // Cleanup the timer
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, wordIndex, words, delay, typeSpeed, deleteSpeed]);

  return (
    <span className="inline-block">
      {currentText}
      {/* The blinking cursor */}
      <span className="inline-block w-[3px] h-[1em] bg-neonBlue ml-1 animate-pulse align-middle"></span>
    </span>
  );
};

export default Typewriter;