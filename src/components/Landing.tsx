import { PropsWithChildren, useEffect, useState } from "react";
import "./styles/Landing.css";
import { useLoading } from "../context/LoadingProvider";

// function useTypingEffect(text: string, delay: number, speed: number, enabled: boolean) {
//   const [displayed, setDisplayed] = useState("");
//   useEffect(() => {
//     if (!enabled) return;
//     let i = 0;
//     const timeout = setTimeout(() => {
//       const interval = setInterval(() => {
//         i++;
//         setDisplayed(text.slice(0, i));
//         if (i >= text.length) clearInterval(interval);
//       }, speed);
//       return () => clearInterval(interval);
//     }, delay);
//     return () => clearTimeout(timeout);
//   }, [text, delay, speed, enabled]);
//   return displayed;
// }

// Types each word out, pauses, deletes it, then moves to the next word — loops forever.
function useLoopingTypewriter(
  words: string[],
  enabled: boolean,
  startDelay = 1500,
  typeSpeed = 120,
  deleteSpeed = 50,
  pauseTime = 2000
) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    if (!enabled || words.length === 0) return;
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      const currentWord = words[wordIndex];
      if (!deleting) {
        charIndex++;
        setDisplayed(currentWord.slice(0, charIndex));
        if (charIndex === currentWord.length) {
          deleting = true;
          timeoutId = setTimeout(tick, pauseTime);
          return;
        }
      } else {
        charIndex--;
        setDisplayed(currentWord.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
        }
      }
      timeoutId = setTimeout(tick, deleting ? deleteSpeed : typeSpeed);
    };

    timeoutId = setTimeout(tick, startDelay);
    return () => clearTimeout(timeoutId);
  }, [words, enabled, startDelay, typeSpeed, deleteSpeed, pauseTime]);
  return displayed;
}

const HEADLINE_WORDS = ["SUMIT DIWAKAR", "FULL STACK DEVELOPER", "WEB DEVELOPER", "SOFTWARE DEVELOPER"];

const Landing = ({ children }: PropsWithChildren) => {
  const { isLoading } = useLoading();
 const headline = useLoopingTypewriter(HEADLINE_WORDS, !isLoading);
  

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-circle1"></div>
        <div className="landing-circle2"></div>
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1 className="landing-typed-name" aria-label="Sumit Diwakar, Full Stack Developer">
              {headline}<span className="typing-cursor">|</span>
            </h1>
          </div>
          <div className="landing-avatar-slot">
            {children}
          </div>
          <div className="landing-info">
            <h3>A Creative</h3>
            <h2 className="landing-info-h2" aria-label="Builder, Engineer">
              <div className="landing-h2-1">Builder</div>
              <div className="landing-h2-2">Engineer</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Engineer</div>
              <div className="landing-h2-info-1">Builder</div>
            </h2>
            <button
              className="landing-chat-cta"
              type="button"
              data-cursor="disable"
              onClick={() => {
                document
                  .getElementById("about")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span className="landing-chat-dot" />
              <span>Scroll to explore!</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Landing;
