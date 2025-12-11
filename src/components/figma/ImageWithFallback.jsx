import React from "react";

export function ImageWithFallback({ src, fallback, alt = "", ...props }) {
  const onError = (e) => {
    if (fallback && e.target.src !== fallback) e.target.src = fallback;
  };
  return <img src={src} alt={alt} onError={onError} {...props} />;
}