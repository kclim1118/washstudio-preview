import { Fragment, type CSSProperties } from "react";

// DeepBook-exact rolling label: splits into words; each word inherits the
// parent .btn-roll-text shadow duplicate and rolls up with a 20ms stagger.
export function RollingText({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="btn-roll-word" style={{ "--i": i } as CSSProperties}>
            {w}
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}
