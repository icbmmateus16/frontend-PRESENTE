interface SectionNumberProps {
  number: string;
  label: string;
  color?: string;
}

export const SectionNumber = ({ number, label, color }: SectionNumberProps) => (
  <div className="section-num mb-5">
    <span className="section-num__digit" style={color ? { color } : undefined}>{number}</span>
    <div className="section-num__line" />
    <span>{label}</span>
  </div>
);
