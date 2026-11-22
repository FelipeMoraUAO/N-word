import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function EscapingNo({ onChooseNo = () => {}, onSettled = () => {} }) {
  const [position, setPosition] = useState(null);
  const [moves, setMoves] = useState(0);
  const buttonRef = useRef(null);
  const startRect = useRef(null);
  const animation = useRef(null);
  const lastMove = useRef(-Infinity);
  useLayoutEffect(() => {
    animation.current?.cancel();
    if (!position || !startRect.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = startRect.current;
    animation.current = buttonRef.current.animate([
      { transform: `translate3d(${from.left - parseFloat(position.left)}px, ${from.top - parseFloat(position.top)}px, 0)` },
      { transform: "translate3d(0, 0, 0)" },
    ], { duration: 440, easing: "cubic-bezier(.22,.68,.25,1)" });
    return () => animation.current?.cancel();
  }, [position]);
  useEffect(() => {
    const reset = () => setPosition(null);
    window.addEventListener("resize", reset);
    window.visualViewport?.addEventListener("resize", reset);
    return () => {
      window.removeEventListener("resize", reset);
      window.visualViewport?.removeEventListener("resize", reset);
    };
  }, []);
  function move(event) {
    if (moves >= 10) return;
    if (performance.now() - lastMove.current < 300) return;
    const currentRect = event.currentTarget.getBoundingClientRect();
    const { width, height } = currentRect;
    const viewport = window.visualViewport;
    const left = (viewport?.offsetLeft || 0) + 16;
    const top = (viewport?.offsetTop || 0) + 16;
    const rangeX = Math.max(0, (viewport?.width || window.innerWidth) - width - 32);
    const rangeY = Math.max(0, (viewport?.height || window.innerHeight) - height - 32);
    const protectedRects = [...document.querySelectorAll(".invitation-answers .primary, .surprise-back, .music-controls")]
      .map((element) => element.getBoundingClientRect());
    for (let attempt = 0; attempt < 60; attempt++) {
      const x = left + Math.random() * rangeX;
      const y = top + Math.random() * rangeY;
      const overlaps = protectedRects.some((rect) => x < rect.right + 14 && x + width > rect.left - 14 && y < rect.bottom + 14 && y + height > rect.top - 14);
      const nearPointer = Math.abs(x + width / 2 - event.clientX) < width && Math.abs(y + height / 2 - event.clientY) < height + 20;
      if (!overlaps && !nearPointer) {
        startRect.current = currentRect;
        lastMove.current = performance.now();
        const nextMove = moves + 1;
        setMoves(nextMove);
        if (nextMove >= 10) {
          onSettled();
          setPosition(null);
        } else setPosition({ position: "fixed", left: `${x}px`, top: `${y}px`, zIndex: 8 });
        break;
      }
    }
  }
  const button = <button ref={buttonRef} className="surprise-no" style={position || undefined}
    onPointerEnter={(event) => { if (event.pointerType === "mouse") move(event); }}
    onPointerDown={(event) => { if (moves < 10) { event.preventDefault(); move(event); } }}
    onClick={(event) => { if (moves >= 10) onChooseNo(); else move(event); }}>No</button>;
  return position ? <><span aria-hidden="true" style={{ display: "inline-block", width: 110, height: 48 }} />{createPortal(button, document.body)}</> : button;
}
