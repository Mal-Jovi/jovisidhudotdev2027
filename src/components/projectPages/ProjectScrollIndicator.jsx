import { useEffect, useRef } from "react";

export default function ProjectScrollIndicator({ contentRef }) {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const content = contentRef.current;
    const scroller = track.closest(".projects-main");

    function updateIndicator() {
      const { clientHeight, scrollHeight, scrollTop } = scroller;
      const scrollRange = scrollHeight - clientHeight;
      track.hidden = scrollRange <= 1;
      if (track.hidden) return;

      // Clamp elastic overscroll so the marker stays within the rail.
      const progress = Math.min(1, Math.max(0, scrollTop / scrollRange));
      const markerSize = Math.max(12, (clientHeight / scrollHeight) * 100);
      track.style.setProperty("--rail-viewport", `${clientHeight}px`);
      track.style.setProperty("--rail-marker-size", `${markerSize}%`);
      track.style.setProperty("--rail-marker-offset", `${progress * (100 - markerSize)}%`);
    }

    const resizeObserver = new ResizeObserver(updateIndicator);
    resizeObserver.observe(content);
    resizeObserver.observe(scroller);
    scroller.addEventListener("scroll", updateIndicator, { passive: true });
    updateIndicator();

    return () => {
      resizeObserver.disconnect();
      scroller.removeEventListener("scroll", updateIndicator);
    };
  }, [contentRef]);

  return (
    <div className="project-scroll-indicator" aria-hidden="true">
      <div className="project-scroll-track" ref={trackRef} hidden />
    </div>
  );
}
