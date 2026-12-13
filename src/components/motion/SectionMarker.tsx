interface SectionMarkerProps {
  number: string;
  label: string;
  className?: string;
}

/** Drawing-sheet style section label: "04 ── Проекти". Static markup, decorative line. */
export default function SectionMarker({ number, label, className = "" }: SectionMarkerProps) {
  return (
    <p className={"rv-marker " + className}>
      <span className="rv-marker-num">{number}</span>
      <span className="rv-marker-line" aria-hidden="true" />
      <span>{label}</span>
    </p>
  );
}
