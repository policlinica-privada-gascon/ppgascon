type WordmarkProps = {
  tone?: "ink" | "light";
  layout?: "inline" | "stacked";
};

export function Wordmark({ tone = "ink", layout = "inline" }: WordmarkProps) {
  const base = tone === "light" ? "text-white" : "text-ink";
  const accent = tone === "light" ? "text-mint" : "text-brand";

  if (layout === "stacked") {
    return (
      <span className={`inline-flex items-center gap-2 font-display font-bold ${base}`}>
        <span className="text-[18px] leading-none">
          PP<span className={accent}>G</span> <span className={accent}>|</span>
        </span>
        <span className="text-[11px] leading-[13px]">
          <span className="block">POLICLÍNICA PRIVADA</span>
          <span className={`block ${accent}`}>GASCÓN</span>
        </span>
      </span>
    );
  }

  return (
    <span
      className={`inline-block font-display text-[14.2px] leading-none font-bold whitespace-nowrap ${base}`}
    >
      PP<span className={accent}>G</span> <span className={accent}>|</span> POLICLÍNICA
      PRIVADA <span className={accent}>GASCÓN</span>
    </span>
  );
}
