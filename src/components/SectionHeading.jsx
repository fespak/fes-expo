// Shared section header: small eyebrow, poster-style italic headline, intro text.
export default function SectionHeading({
  eyebrow,
  title,
  children,
  align = "center",
  tone = "light",
  className = "",
}) {
  const dark = tone === "dark";
  const centered = align === "center";

  return (
    <div className={`${centered ? "text-center mx-auto" : ""} max-w-3xl ${className}`}>
      {eyebrow && (
        <p
          className={`inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] mb-4 ${
            dark ? "text-aqua" : "text-royal"
          }`}
        >
          <span className={`h-0.5 w-6 rounded-full ${dark ? "bg-aqua" : "bg-royal"}`} />
          {eyebrow}
        </p>
      )}

      <h2
        className={`font-display italic font-black uppercase tracking-tight leading-[0.95] text-3xl sm:text-4xl lg:text-5xl text-balance ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>

      {children && (
        <p
          className={`mt-5 text-base sm:text-lg leading-relaxed text-pretty ${centered ? "mx-auto max-w-2xl" : ""} ${
            dark ? "text-white/75" : "text-ink/70"
          }`}
        >
          {children}
        </p>
      )}
    </div>
  );
}
