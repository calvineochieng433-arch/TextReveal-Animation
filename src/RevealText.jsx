import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function RevealText({ children }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;

    const textElement = el.querySelector("h1, p");

    const words = textElement.innerText.split(" ");

    textElement.innerHTML = words
      .map(
        (word) => `
        <span class="word">
          <span class="word-inner">${word}</span>
          <span class="block"></span>
        </span>
      `
      )
      .join(" ");

    const wordWrappers = el.querySelectorAll(".word");
    const blocks = el.querySelectorAll(".block");
    const wordInners = el.querySelectorAll(".word-inner");

    gsap.set(wordInners, { opacity: 0 });
    gsap.set(blocks, {
      scaleX: 0,
      transformOrigin: "left center",
    });

    wordWrappers.forEach((wrapper, i) => {
      const block = blocks[i];
      const text = wordInners[i];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
        },
        delay: i * 0.04,
      });

      tl.to(block, {
        scaleX: 1,
        duration: 0.4,
        ease: "power3.inOut",
      })
        .set(text, { opacity: 1 })
        .set(block, { transformOrigin: "right center" })
        .to(block, {
          scaleX: 0,
          duration: 0.4,
          ease: "power3.inOut",
        });
    });
  }, []);

  return (
    <div className="reveal-text" ref={containerRef}>
      {children}
    </div>
  );
}