type CheckListProps = {
  left: readonly string[];
  right: readonly string[];
  tone?: "light" | "dark";
};

export function CheckList({ left, right, tone = "light" }: CheckListProps) {
  const mark = tone === "dark" ? "text-check" : "text-brand";
  const text = tone === "dark" ? "text-white" : "text-ink";

  return (
    <div className="flex flex-col gap-3 nav:flex-row nav:gap-7">
      {[left, right].map((column, index) => (
        <ul key={index} className="flex min-w-0 flex-1 flex-col gap-3">
          {column.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.65]">
              <span className={`font-bold ${mark}`} aria-hidden="true">
                ✓
              </span>
              <span className={text}>{item}</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
