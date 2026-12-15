import { useEffect } from "react";

// A grid behind the whole site. Near the mouse the lines light up and a soft glow follows.
// Touch screens have no mouse, so they only see the faint grid.
const SiteGrid = () => {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty("--mx", `${event.clientX}px`);
        root.style.setProperty("--my", `${event.clientY}px`);
      });
    };
    const hide = () => {
      root.style.setProperty("--mx", "-9999px");
      root.style.setProperty("--my", "-9999px");
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <div aria-hidden="true" className="site-grid">
      <div className="site-grid-lines" />
      <div className="site-grid-lines site-grid-lit" />
      <div className="site-grid-glow" />
    </div>
  );
};

export default SiteGrid;
