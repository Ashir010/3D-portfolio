import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { smoother } from "../Navbar";

export function initialFX() {
  document.body.style.overflowY = "auto";
  smoother?.paused(false);
  const mainEl = document.getElementsByTagName("main")[0];
  if (mainEl) mainEl.classList.add("main-active");
  gsap.to("body", {
    backgroundColor: "#0a0e17",
    duration: 0.5,
    delay: 1,
  });

  const landingText = new SplitText(
    [
      ".landing-info h3",
      ".landing-info h2",
      ".landing-intro h2",
      ".landing-intro h1",
    ],
    {
      type: "chars,lines",
      linesClass: "split-line",
    }
  );
  gsap.fromTo(
    landingText.chars,
    { opacity: 0, y: 80 },
    {
      opacity: 1,
      duration: 1.0,
      ease: "power3.out",
      y: 0,
      stagger: 0.02,
      delay: 0.05,
    }
  );

  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 0.6,
      ease: "power1.inOut",
      delay: 0,
    }
  );

}
