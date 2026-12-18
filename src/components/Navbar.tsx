import { useEffect, useRef, useState } from "react";

const navLinks = [
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "certifications", title: "Certifications" },
];

const profileLinks = [
  { title: "LinkedIn", href: "https://www.linkedin.com/in/anupamas02/" },
  { title: "HackerOne", href: "https://hackerone.com/anupam-singh" },
  { title: "Medium", href: "https://medium.com/@anupamas02" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState("");

  // Highlights the link of the section in the middle of the screen.
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    const clearAtTop = () => {
      if (window.scrollY < 200) setActive("");
    };
    window.addEventListener("scroll", clearAtTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", clearAtTop);
    };
  }, []);

  return (
    <div className="fixed top-0 z-10 left-0 w-full max-h-dvh overflow-y-auto bg-background/95 border-b border-secondary backdrop-blur-md">
      <nav aria-label="Main navigation" onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }} className="max-w-[1200px] mx-auto px-6 sm:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
        <a href="#top" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 font-bold text-sm sm:text-base">
          <img src="/avatar.png" alt="" width="36" height="36" className="nav-avatar w-9 h-9 rounded-full object-cover" />
          Anupam Singh
        </a>
        <button
          ref={menuButton}
          type="button"
          className="xl:hidden border border-secondary rounded-md px-3 min-h-11 text-sm font-semibold"
          aria-expanded={menuOpen}
          aria-controls="navigation-links"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close menu" : "Menu"}
        </button>
        <div id="navigation-links" className={`${menuOpen ? "flex" : "hidden"} xl:flex w-full xl:w-auto flex-col xl:flex-row xl:items-center gap-2 xl:gap-4`}>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setMenuOpen(false)}
              aria-current={active === link.id ? "location" : undefined}
              className={`nav-link font-mono text-xs py-3 ${active === link.id ? "nav-link-active" : ""}`}
            >
              {link.title}
            </a>
          ))}
          <span aria-hidden="true" className="hidden xl:block w-px h-4 bg-secondary" />
          {profileLinks.map((link) => (
            <a
              key={link.title}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link font-mono text-xs py-3"
            >
              {link.title}
            </a>
          ))}
          <span aria-hidden="true" className="hidden xl:block w-px h-4 bg-secondary" />
          <a href="/resume.pdf" className="text-sm py-3 hover:underline underline-offset-4">
            Résumé (PDF)
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="glow-button bg-accent text-background rounded-md px-5 py-3 font-semibold text-sm w-fit">
            Contact Anupam
          </a>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
