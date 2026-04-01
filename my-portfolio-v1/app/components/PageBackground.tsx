/**
 * Layered static background for the homepage: grid + dual glow blobs + hero radial.
 * No animation — low opacity for readability.
 */
export function PageBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      {/* Layered dark base — visibly richer than flat black, still subdued */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_0%,#0c0d12_0%,#060608_45%,#040405_100%)]" />

      {/* Very subtle radial highlight in the hero zone (upper center) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_14%,rgba(34,211,238,0.065),rgba(139,92,246,0.035)_38%,transparent_62%)]" />

      {/* Two soft blurred glow blobs — cyan + violet only */}
      <div className="absolute -left-[22%] -top-[18%] h-[min(68vh,540px)] w-[min(68vw,500px)] rounded-full bg-cyan-400/[0.09] blur-[110px]" />
      <div className="absolute -right-[18%] top-[8%] h-[min(58vh,480px)] w-[min(62vw,460px)] rounded-full bg-violet-500/[0.075] blur-[115px]" />

      {/* Faint grid */}
      <div className="absolute inset-0 opacity-[0.24] [background-image:linear-gradient(rgba(255,255,255,0.032)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.032)_1px,transparent_1px)] [background-size:52px_52px]" />

      {/* Gentle edge darkening so body copy stays crisp */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.2)_100%)]" />
    </div>
  );
}
