import { useEffect, useRef, useState } from "react";

export function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect(); } },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, show];
}

export function Reveal({ children, className = "", delay = 0 }) {
  const [ref, show] = useReveal();
  const d = delay ? ` reveal-d${delay}` : "";
  return (
    <div ref={ref} className={`reveal${d} ${show ? "show" : ""} ${className}`}>
      {children}
    </div>
  );
}
