"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(motionQuery);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/** True once mounted in a browser that allows motion. False on the server. */
function useMotionAllowed() {
  return useSyncExternalStore(
    subscribe,
    () => !window.matchMedia(motionQuery).matches,
    () => false,
  );
}

type Props = { roles: string[] };

/**
 * Types each role out, pauses, deletes it and moves to the next, like a
 * terminal prompt. Shows the first role as plain text when the visitor
 * prefers reduced motion (and before hydration).
 */
export default function TypedRoles({ roles }: Props) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(roles[0] ?? "");
  const [deleting, setDeleting] = useState(false);
  const animate = useMotionAllowed() && roles.length > 1;

  useEffect(() => {
    if (!animate) return;
    const full = roles[index];
    let delay = deleting ? 40 : 85;
    if (!deleting && text === full) delay = 1800;
    if (deleting && text === "") delay = 300;

    const t = window.setTimeout(() => {
      if (!deleting && text === full) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else {
        setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
      }
    }, delay);
    return () => window.clearTimeout(t);
  }, [animate, deleting, index, roles, text]);

  return (
    <span>
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden="true" className="text-white">
        {text}
        <span className="caret ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.15em] bg-accent" />
      </span>
    </span>
  );
}
