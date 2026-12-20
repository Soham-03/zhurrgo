export default function SectionHeading({
  eyebrow,
  title,
  accent,
  body,
  light = false,
  center = false,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  body?: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <span className={`eyebrow ${light ? "text-brass-light" : "text-forest-600"}`}>
        <span className="h-px w-6 bg-current" /> {eyebrow}
      </span>
      <h2
        className={`mt-4 font-display text-4xl leading-[1.05] font-medium tracking-tight sm:text-5xl ${
          light ? "text-beige-50" : "text-forest-900"
        }`}
      >
        {title} {accent && <em className={`font-normal ${light ? "text-brass-light" : "text-forest-600"}`}>{accent}</em>}
      </h2>
      {body && <p className={`mt-4 text-lg leading-relaxed ${light ? "text-beige-200/75" : "text-forest-900/70"}`}>{body}</p>}
    </div>
  );
}
