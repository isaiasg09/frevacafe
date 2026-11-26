export function BrandMark({ tone = "sage", size = "md" }) {
  const src = tone === "light" ? "/logo-freva-light.png" : "/logo-freva-sage.png";
  const heightClass = size === "lg" ? "h-12 sm:h-14" : "h-8 sm:h-9";

  return (
    <span className="inline-flex items-center select-none">
      <img
        src={src}
        alt="Freva Café"
        className={`${heightClass} w-auto object-contain`}
        decoding="async"
      />
    </span>
  );
}
