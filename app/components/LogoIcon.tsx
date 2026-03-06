export default function LogoIcon() {
  return (
    <div className="relative h-20 w-20 rounded-[18px] bg-gradient-to-br from-brand-dark via-brand-mid to-brand-sage overflow-hidden">
      {/* Card Back */}
      <div
        className="absolute left-6 top-[25px] h-[26px] w-[39px] rounded bg-white/40"
        style={{ transform: "rotate(8deg)" }}
      />
      {/* Card Front */}
      <div
        className="absolute left-[15px] top-[33px] h-[26px] w-[39px] rounded bg-white"
        style={{ transform: "rotate(-3deg)" }}
      />
      {/* Gold Line */}
      <div
        className="absolute left-[19px] top-[46px] h-0.5 w-3.5 rounded-sm bg-gold"
        style={{ transform: "rotate(-3deg)" }}
      />
      {/* Dot */}
      <div className="absolute left-[51px] top-[25px] h-[5px] w-[5px] rounded-full bg-gold" />
      {/* Content Line */}
      <div
        className="absolute left-5 top-[50px] h-0.5 w-[9px] rounded-sm bg-brand-pale/70"
        style={{ transform: "rotate(-3deg)" }}
      />
    </div>
  );
}
