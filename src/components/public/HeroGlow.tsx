/** Decorative hero background elements — layered glow orbs + floating ring.
    Pure CSS, no JS, no external deps. Respects reduced motion via globals. */
export function HeroGlow() {
  return (
    <div className="pointer-events-none inset-0 z-0 overflow-hidden">
      {/* Large blue orb, top-left, slow float */}
      <div className="axiom-glow-orb axiom-glow-orb-blue w-[600px] h-[600px] -top-[200px] -left-[200px] axiom-animate-float" style={{ animationDelay: "0s" }} />
      {/* Navy orb, bottom-right, slower float */}
      <div className="axiom-glow-orb axiom-glow-orb-navy w-[700px] h-[700px] -bottom-[250px] -right-[250px] axiom-animate-float" style={{ animationDelay: "2s" }} />
      {/* Electric-blue ring, center-right */}
      <div className="axiom-tech-ring w-[300px] h-[300px] top-1/2 right-[-60px] -translate-y-1/2 axiom-animate-orbit" />
      {/* Smaller accent ring, left */}
      <div className="axiom-tech-ring w-[160px] h-[160px] top-[30%] left-[-40px] axiom-animate-orbit" style={{ animationDelay: "1s" }} />
    </div>
  );
}
