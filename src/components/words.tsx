import type { ElementType } from "react";

/** Splits text into words that rise in one after another when revealed. */
export function Words({
  text,
  as: Tag = "span",
  className,
  id,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  id?: string;
}) {
  return (
    <Tag id={id} className={className} data-reveal="words" aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden>
          <span className="rw" style={{ "--i": i } as React.CSSProperties}>
            {w}
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}
