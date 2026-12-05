import { useLayoutEffect, useRef, useCallback } from "react";
import Lenis from "lenis";

export const ScrollStackItem = ({ children, itemClassName = "" }) => (
  <div
    className={`scroll-stack-card relative w-full h-80 my-8 p-12 rounded-[40px] shadow-[0_0_30px_rgba(0,0,0,0.1)] box-border origin-top will-change-transform ${itemClassName}`.trim()}
    style={{
      backfaceVisibility: "hidden",
      transformStyle: "preserve-3d",
    }}
  >
    {children}
  </div>
);

const ScrollStack = ({
  children,
  className = "",
  itemDistance = 100,
  itemScale = 0.03,
  itemStackDistance = 30,
  stackPosition = "20%",
  scaleEndPosition = "10%",
  baseScale = 0.85,
  rotationAmount = 0,
  blurAmount = 0,
  useWindowScroll = false,
  onStackComplete,
  debug = false, // 🧩 log yoqish/o'chirish uchun
}) => {
  const scrollerRef = useRef(null);
  const animationFrameRef = useRef(null);
  const lenisRef = useRef(null);
  const cardsRef = useRef([]);

  // ---------------------------
  // 🧮 To‘g‘rilangan offset hisoblash
  // ---------------------------
  const getElementOffset = useCallback(
    (element) => {
      if (useWindowScroll) {
        const rect = element.getBoundingClientRect();
        return rect.top + window.scrollY;
      } else {
        const rect = element.getBoundingClientRect();
        const scroller = scrollerRef.current;
        if (!scroller) return 0;
        return (
          rect.top + scroller.scrollTop - scroller.getBoundingClientRect().top
        );
      }
    },
    [useWindowScroll]
  );

  const getScrollData = useCallback(() => {
    if (useWindowScroll) {
      return {
        scrollTop: window.scrollY,
        containerHeight: window.innerHeight,
      };
    } else {
      const scroller = scrollerRef.current;
      return {
        scrollTop: scroller.scrollTop,
        containerHeight: scroller.clientHeight,
      };
    }
  }, [useWindowScroll]);

  // ---------------------------
  // 🌀 Karta transform update
  // ---------------------------
  const updateCardTransforms = useCallback(() => {
    const { scrollTop, containerHeight } = getScrollData();
    const stackPositionPx =
      typeof stackPosition === "string" && stackPosition.includes("%")
        ? (parseFloat(stackPosition) / 100) * containerHeight
        : parseFloat(stackPosition);

    cardsRef.current.forEach((card, i) => {
      const cardTop = getElementOffset(card);
      const translateY =
        scrollTop - cardTop + stackPositionPx + itemStackDistance * i;

      if (debug && i === 0) {
        // 🧩 faqat birinchi (tepadagi) kartaning koordinatalarini log qilamiz
        console.log(
          `%c[ScrollStack Debug] Card ${i}`,
          "color:#4ADE80;font-weight:bold",
          {
            scrollTop,
            cardTop,
            translateY,
            stackPositionPx,
            containerHeight,
          }
        );
      }

      // oddiy transform (tekshiruv uchun)
      const scale = baseScale + i * itemScale;
      card.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
    });
  }, [
    itemScale,
    itemStackDistance,
    stackPosition,
    baseScale,
    getScrollData,
    getElementOffset,
    debug,
  ]);

  // ---------------------------
  // 📜 Scroll listener
  // ---------------------------
  const handleScroll = useCallback(() => {
    updateCardTransforms();
  }, [updateCardTransforms]);

  const setupLenis = useCallback(() => {
    const lenis = new Lenis({
      wrapper: useWindowScroll ? undefined : scrollerRef.current,
      content: useWindowScroll
        ? undefined
        : scrollerRef.current.querySelector(".scroll-stack-inner"),
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenis.on("scroll", handleScroll);

    const raf = (time) => {
      lenis.raf(time);
      animationFrameRef.current = requestAnimationFrame(raf);
    };
    animationFrameRef.current = requestAnimationFrame(raf);
    lenisRef.current = lenis;
  }, [handleScroll, useWindowScroll]);

  // ---------------------------
  // ⚙️ Lifecycle
  // ---------------------------
  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const cards = Array.from(
      useWindowScroll
        ? document.querySelectorAll(".scroll-stack-card")
        : scroller.querySelectorAll(".scroll-stack-card")
    );
    cardsRef.current = cards;

    setupLenis();
    updateCardTransforms();

    return () => {
      if (animationFrameRef.current)
        cancelAnimationFrame(animationFrameRef.current);
      lenisRef.current?.destroy();
    };
  }, [setupLenis, updateCardTransforms, useWindowScroll]);

  // ---------------------------
  // 🧱 Render
  // ---------------------------
  const containerClassName = useWindowScroll
    ? `relative w-full ${className}`.trim()
    : `relative w-full h-full overflow-y-auto ${className}`.trim();

  return (
    <div ref={scrollerRef} className={containerClassName}>
      <div className="scroll-stack-inner pt-[15vh] px-20 pb-[50rem] min-h-screen">
        {children}
        <div className="scroll-stack-end w-full h-px" />
      </div>
    </div>
  );
};

export default ScrollStack;
