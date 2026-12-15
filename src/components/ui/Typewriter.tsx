import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

type TypewriterProps = {
  prompt: string;
  command: string;
  output: string;
};

// A small terminal that types `command`, then shows `output`.
// Screen readers read only the output; reduced motion shows it all at once.
const Typewriter: React.FC<TypewriterProps> = ({ prompt, command, output }) => {
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduce) return;
    let i = 0;
    let timer: number;
    setTyped(0);
    setDone(false);
    const tick = () => {
      i += 1;
      setTyped(i);
      if (i < command.length) timer = window.setTimeout(tick, 85);
      else timer = window.setTimeout(() => setDone(true), 380);
    };
    timer = window.setTimeout(tick, 450);
    return () => window.clearTimeout(timer);
  }, [reduce, command]);

  const shownCommand = reduce ? command : command.slice(0, typed);
  const showOutput = reduce || done;

  return (
    <div className="hero-terminal">
      <p className="sr-only">{output}</p>
      <div aria-hidden="true" className="hero-terminal-bar">
        <span /><span /><span />
      </div>
      <div aria-hidden="true" className="hero-terminal-body">
        <p>
          <span className="text-accent">{prompt}</span>
          <span className="text-subtle">$</span> {shownCommand}
          {!showOutput && <span className="blink-cursor">▍</span>}
        </p>
        <p className={`text-foreground transition-opacity duration-500 ${showOutput ? "opacity-100" : "opacity-0"}`}>
          <span className="text-accent">→</span> {output}
          {showOutput && <span className="blink-cursor">▍</span>}
        </p>
      </div>
    </div>
  );
};

export default Typewriter;
