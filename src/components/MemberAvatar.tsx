"use client";

import React, { useState } from "react";

interface MemberAvatarProps {
  src: string;
  alt: string;
  className?: string;
}

export function MemberAvatar({ src, alt, className = "" }: MemberAvatarProps) {
  const [imgSrc, setImgSrc] = useState(src || "/images/members/default-avatar.webp");
  const [fallbackStep, setFallbackStep] = useState(0);

  const handleError = () => {
    if (fallbackStep === 0) {
      setFallbackStep(1);
      setImgSrc("/images/members/default-avatar.webp");
    } else if (fallbackStep === 1) {
      setFallbackStep(2);
      setImgSrc("/images/members/default-avatar.svg");
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      onError={handleError}
      className={className}
    />
  );
}
