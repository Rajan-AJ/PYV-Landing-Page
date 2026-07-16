type SectionHeadingProps = {
  dark: string;
  pink: string;
  darkSuffix?: string;
  align?: "left" | "center";
  subtitle?: string;
  as?: "h1" | "h2";
};

export default function SectionHeading({
  dark,
  pink,
  darkSuffix = "",
  align = "center",
  subtitle,
  as = "h2",
}: SectionHeadingProps) {
  const Tag = as;
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <Tag className="text-3xl sm:text-4xl font-bold font-heading tracking-tight text-brand-navy">
        {dark} <span className="text-brand-pink">{pink}</span>
        {darkSuffix}
      </Tag>
      {subtitle ? (
        <p
          className={`mt-3 text-base text-[#333333]/80 max-w-2xl ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
