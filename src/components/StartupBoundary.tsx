import { Component, useLayoutEffect, type ReactNode } from "react";

function showFallback(visible: boolean) {
  const fallback = document.getElementById("portfolio-fallback");
  if (fallback) fallback.hidden = !visible;
}

export function StartupReady({ children }: { children: ReactNode }) {
  // Remove the backup page before the first paint of the app, so the two never show together.
  useLayoutEffect(() => {
    showFallback(false);
    return () => showFallback(true);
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
    document.documentElement.classList.remove("app-loading");
    showFallback(true);
    console.error("Portfolio rendering failed; contact fallback remains available.", error);
  }

  render() {
    return this.state.failed ? null : <StartupReady>{this.props.children}</StartupReady>;
  }
}
