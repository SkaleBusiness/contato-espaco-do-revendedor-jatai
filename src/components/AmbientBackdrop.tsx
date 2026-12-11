export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#160915]"
    >
      {/* Base deep brand gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(148deg, #2A0D25 0%, #1F1124 34%, #1A1423 62%, #0B2524 100%)',
        }}
      />

      {/* Top-left vibrant magenta & wine aura */}
      <div
        className="animate-ambient-drift absolute -top-[22%] -left-[24%] h-[74vh] w-[90vw] max-w-[780px] rounded-full blur-[110px] sm:blur-[130px]"
        style={{
          background:
            'radial-gradient(circle at 42% 42%, rgba(216, 50, 146, 0.52) 0%, rgba(152, 27, 50, 0.34) 45%, rgba(89, 53, 78, 0.08) 78%, transparent 100%)',
        }}
      />

      {/* Mid-center sophisticated purple depth */}
      <div
        className="absolute top-[22%] left-1/2 h-[62vh] w-[96vw] max-w-[720px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(89, 53, 78, 0.55) 0%, rgba(152, 27, 50, 0.16) 52%, transparent 82%)',
        }}
      />

      {/* Bottom-right emerald & petrol futuristic glow */}
      <div
        className="animate-ambient-drift-reverse absolute -right-[20%] -bottom-[20%] h-[70vh] w-[88vw] max-w-[760px] rounded-full blur-[115px] sm:blur-[135px]"
        style={{
          background:
            'radial-gradient(circle at 58% 58%, rgba(0, 168, 120, 0.44) 0%, rgba(0, 107, 99, 0.38) 46%, rgba(89, 53, 78, 0.06) 78%, transparent 100%)',
        }}
      />

      {/* Subtle architectural luminous arc detail */}
      <div
        className="absolute top-[8%] left-1/2 h-[540px] w-[540px] -translate-x-1/2 rounded-full border border-white/[0.045]"
        style={{
          maskImage:
            'radial-gradient(circle, rgba(0,0,0,0.85) 20%, transparent 72%)',
          WebkitMaskImage:
            'radial-gradient(circle, rgba(0,0,0,0.85) 20%, transparent 72%)',
        }}
      />

      {/* Soft top luminous vignette for contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 65% at 50% 18%, rgba(255, 255, 255, 0.03) 0%, rgba(12, 6, 14, 0.36) 100%)',
        }}
      />
    </div>
  );
}
