import type { ReactNode } from "react";

export function SectionHeading({ number, eyebrow, title, description, action }: {
  number: string; eyebrow: string; title: string; description: string; action?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div className="section-number">{number}</div>
      <div className="section-heading-copy">
        <p className="eyebrow"><span className="eyebrow-line"/>{eyebrow}</p>
        <h2>{title}</h2>
        <p className="muted">{description}</p>
      </div>
      {action && <div className="section-heading-action">{action}</div>}
    </div>
  );
}
