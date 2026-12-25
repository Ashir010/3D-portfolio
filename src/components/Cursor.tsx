import { useEffect, useRef } from "react";
import "./styles/Cursor.css";
import gsap from "gsap";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || !window.matchMedia("(pointer: fine)").matches) return;

    let hover = false;
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.2, ease: "power2.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.2, ease: "power2.out" });

    const onMouseMove = (e: MouseEvent) => {
      if (!hover) {
        xTo(e.clientX);
        yTo(e.clientY);
      }
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });

    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-cursor]"));
    const enterHandlers: Array<{ el: HTMLElement; onOver: (e: MouseEvent) => void; onOut: () => void }> = [];

    items.forEach((element) => {
      const onOver = (e: MouseEvent) => {
        const target = e.currentTarget as HTMLElement;
        const rect = target.getBoundingClientRect();

        if (element.dataset.cursor === "icons") {
          cursor.classList.add("cursor-icons");
          gsap.to(cursor, { x: rect.left, y: rect.top, duration: 0.15 });
          cursor.style.setProperty("--cursorH", `${rect.height}px`);
          hover = true;
        }
        if (element.dataset.cursor === "disable") {
          cursor.classList.add("cursor-disable");
        }
      };
      const onOut = () => {
        cursor.classList.remove("cursor-disable", "cursor-icons");
        hover = false;
      };
      element.addEventListener("mouseover", onOver);
      element.addEventListener("mouseout", onOut);
      enterHandlers.push({ el: element, onOver, onOut });
    });

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      enterHandlers.forEach(({ el, onOver, onOut }) => {
        el.removeEventListener("mouseover", onOver);
        el.removeEventListener("mouseout", onOut);
      });
    };
  }, []);

  return <div className="cursor-main" ref={cursorRef}></div>;
};

export default Cursor;
