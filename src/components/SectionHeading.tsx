import type { ReactNode } from 'react';

interface Props { label?: string; children: ReactNode; description?: string; }
export default function SectionHeading({ label, children, description }: Props) {
  return <div className="section-heading">
    {label && <p className="eyebrow">{label}</p>}
    <h2>{children}</h2>
    {description && <p className="section-intro">{description}</p>}
  </div>;
}
