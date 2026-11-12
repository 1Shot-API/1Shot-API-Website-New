"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

type CardShuffleProps = {
  back: ReactNode;
  front: ReactNode;
  leaveDebounceMs?: number;
};

export function CardShuffle({
  back,
  front,
  leaveDebounceMs = 250,
}: CardShuffleProps) {
  const [isShuffled, setIsShuffled] = useState(false);
  const leaveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearLeaveTimeout = () => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current);
      leaveTimeoutRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearLeaveTimeout();
    };
  }, []);

  const handlePointerEnter = () => {
    clearLeaveTimeout();
    setIsShuffled(true);
  };

  const handlePointerLeave = () => {
    clearLeaveTimeout();
    leaveTimeoutRef.current = setTimeout(() => {
      setIsShuffled(false);
      leaveTimeoutRef.current = null;
    }, leaveDebounceMs);
  };

  return (
    <div
      className="shuffle-group relative grid place-items-center w-full [perspective:1200px]"
      data-shuffle={isShuffled ? "on" : "off"}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <div className="shuffle-card-back pointer-events-none col-start-1 row-start-1 w-full flex justify-center">
        {back}
      </div>
      <div className="shuffle-card-front pointer-events-none col-start-1 row-start-1 w-full flex justify-center">
        {front}
      </div>
    </div>
  );
}
