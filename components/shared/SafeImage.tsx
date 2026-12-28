"use client";

import React, { useState } from "react";
import { CakeSlice } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function SafeImage({
  src,
  alt,
  className = "w-full h-full object-cover",
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className="w-full h-full bg-[#F1E4D8] flex flex-col items-center justify-center text-[#5D514B]/60 gap-2 p-4">
        <CakeSlice size={28} strokeWidth={1.5} className="text-[#C97859]" />
        <span className="text-[11px] font-medium text-center line-clamp-1">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
      loading="lazy"
    />
  );
}
