import { Component, useLayoutEffect, type ReactNode } from "react";

function showFallback(visible: boolean) {
  const fallback = document.getElementById("portfolio-fallback");
  const application = document.getElementById("root");
  if (fallback) fallback.hidden = !visible;
  if (application) application.hidden = visible;
}

export function StartupReady({ children }: { children: ReactNode }) {
  // Swap complete views before paint, never a partly rendered application.
  useLayoutEffect(() => {
    const fallback = document.getElementById("portfolio-fallback");
    let mounted = true;
    const revealApplication = () => {
      // A slow startup must not remove an outline or link someone is using.
      if (!mounted || fallback?.contains(document.activeElement)) return;
      showFallback(false);
      const targets: Record<string, string> = {
        "fallback-top": "top",
        "fallback-main": "main",
        "fallback-profile": "about",
        "fallback-projects": "projects",
        "fallback-contact": "contact",
      };
      const target = targets[window.location.hash.slice(1)];
      if (target) {
        window.history.replaceState(null, "", `#${target}`);
        document.getElementById(target)?.scrollIntoView();
      }
    };
    const onFocusOut = () => queueMicrotask(revealApplication);
    revealApplication();
    fallback?.addEventListener("focusout", onFocusOut);
    return () => {
      mounted = false;
      fallback?.removeEventListener("focusout", onFocusOut);
      showFallback(true);
    };
  }, []);
  return children;
}

export default class StartupBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    showFallback(true);
    console.error("Portfolio rendering failed; core HTML remains available.", error);
  }

  render() {
    return this.state.failed ? null : <StartupReady>{this.props.children}</StartupReady>;
  }
}
