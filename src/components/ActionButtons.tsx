import {ArrowUpRight, MapPin, UserPlus} from 'lucide-react';
import {motion} from 'motion/react';

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-[22px] w-[22px] text-white"
    >
      <path d="M12.031 2C6.506 2 2.028 6.477 2.028 12c0 1.771.463 3.498 1.342 5.022L2 22l5.106-1.339A9.953 9.953 0 0 0 12.031 22c5.524 0 10.002-4.477 10.002-10S17.555 2 12.031 2Zm5.825 14.183c-.246.691-1.434 1.321-1.976 1.399-.506.073-1.147.104-1.85-.118-.427-.135-.974-.316-1.675-.619-2.948-1.273-4.872-4.241-5.019-4.437-.147-.196-1.198-1.594-1.198-3.041s.758-2.159 1.027-2.453c.27-.295.588-.368.784-.368.196 0 .392.002.564.01.181.009.424-.069.663.505.245.589.832 2.036.905 2.183.074.147.123.319.025.515-.098.196-.147.319-.294.491-.147.171-.309.383-.441.514-.147.147-.3.306-.129.6.171.294.761 1.257 1.635 2.036 1.123 1.001 2.07 1.311 2.364 1.458.294.147.466.122.638-.074.171-.196.735-.859.931-1.153.196-.294.392-.245.662-.147.27.098 1.716.809 2.01.956.294.147.49.221.564.343.073.123.073.711-.173 1.402Z" />
    </svg>
  );
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.14,
    },
  },
};

const itemVariants = {
  hidden: {opacity: 0, y: 16},
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export function ActionButtons() {
  return (
    <motion.nav
      aria-label="Links principais do Espaço do Revendedor"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="mt-8 flex w-full flex-col gap-4"
    >
      {/* BOTÃO 01 — SEJA UM REVENDEDOR (Conversão Principal) */}
      <motion.a
        variants={itemVariants}
        href="https://revenda.boticario.com.br/"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex min-h-[78px] w-full items-center gap-4 overflow-hidden rounded-[22px] border border-white/30 px-4 py-4 shadow-[0_14px_38px_-8px_rgba(216,50,146,0.52),0_4px_16px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/45 hover:shadow-[0_18px_44px_-6px_rgba(216,50,146,0.65),0_6px_20px_rgba(0,0,0,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.985] sm:px-5"
        style={{
          background:
            'linear-gradient(135deg, #D83292 0%, #981B32 58%, #59354E 100%)',
        }}
      >
        {/* Top inner glass highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
        />

        {/* Extremely discreet luminous shimmer sweep */}
        <span
          aria-hidden="true"
          className="animate-cta-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        {/* Icon container */}
        <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/30 bg-white/15 shadow-inner backdrop-blur-sm transition-transform duration-200 group-hover:scale-105">
          <UserPlus className="h-[22px] w-[22px] text-white" strokeWidth={2.1} aria-hidden="true" />
        </span>

        {/* Text content */}
        <span className="relative z-10 flex min-w-0 flex-1 flex-col text-left">
          <span className="text-[16px] leading-snug font-semibold tracking-[-0.01em] text-white sm:text-[16.5px]">
            Seja um revendedor
          </span>
          <span className="mt-0.5 text-[12.5px] leading-snug font-normal text-white/90 sm:text-[13px]">
            Comece sua jornada no universo da beleza.
          </span>
        </span>

        {/* Discreet redirection arrow */}
        <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white/90 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white/25 group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
        </span>
      </motion.a>

      {/* BOTÃO 02 — WHATSAPP */}
      <motion.a
        variants={itemVariants}
        href="https://wa.me/5564999230142?text=Ol%C3%A1%2C%20vim%20pelo%20instagram%20e%20quero%20falar%20no%20Espa%C3%A7o%20do%20Revendedor%20de%20Jata%C3%AD."
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex min-h-[76px] w-full items-center gap-4 overflow-hidden rounded-[22px] border border-[#00A878]/45 px-4 py-4 shadow-[0_12px_32px_-10px_rgba(0,168,120,0.42),0_4px_14px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00A878]/70 hover:shadow-[0_16px_38px_-8px_rgba(0,168,120,0.55),0_6px_18px_rgba(0,0,0,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A878] active:scale-[0.985] sm:px-5"
        style={{
          background:
            'linear-gradient(135deg, rgba(0, 168, 120, 0.34) 0%, rgba(0, 107, 99, 0.56) 100%)',
        }}
      >
        {/* Top luminous edge */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#00A878]/70 to-transparent"
        />

        {/* Icon container */}
        <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#00A878]/50 bg-[#00A878]/25 shadow-inner transition-transform duration-200 group-hover:scale-105">
          <WhatsAppIcon />
        </span>

        {/* Text content */}
        <span className="relative z-10 flex min-w-0 flex-1 flex-col text-left">
          <span className="text-[15.5px] leading-snug font-semibold tracking-[-0.01em] text-white sm:text-[16px]">
            Fale com nosso Espaço do Revendedor
          </span>
          <span className="mt-0.5 text-[12.5px] leading-snug font-normal text-white/85 sm:text-[13px]">
            Atendimento pelo WhatsApp.
          </span>
        </span>

        {/* Discreet redirection arrow */}
        <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/85 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#00A878]/35 group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
        </span>
      </motion.a>

      {/* BOTÃO 03 — LOCALIZAÇÃO */}
      <motion.a
        variants={itemVariants}
        href="https://www.google.com/maps/search/Espa%C3%A7o%20Revendedor%20Grupo%20Botic%C3%A1rio/@-17.88353323,-51.71229173,17z?hl=pt-BR"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex min-h-[76px] w-full items-center gap-4 overflow-hidden rounded-[22px] border border-white/20 bg-white/[0.08] px-4 py-4 shadow-[0_12px_32px_-12px_rgba(89,53,78,0.6),0_4px_16px_rgba(0,0,0,0.24)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D83292]/50 hover:bg-white/[0.12] hover:shadow-[0_16px_38px_-10px_rgba(216,50,146,0.38),0_6px_18px_rgba(0,0,0,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D83292] active:scale-[0.985] sm:px-5"
      >
        {/* Subtle purple/magenta edge glow */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#D83292]/60 to-transparent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -bottom-8 h-24 w-24 rounded-full bg-[#59354E]/45 blur-2xl transition-opacity duration-300 group-hover:bg-[#D83292]/35"
        />

        {/* Icon container */}
        <span
          className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 shadow-inner transition-transform duration-200 group-hover:scale-105"
          style={{
            background:
              'linear-gradient(135deg, rgba(216, 50, 146, 0.25) 0%, rgba(89, 53, 78, 0.45) 100%)',
          }}
        >
          <MapPin className="h-[22px] w-[22px] text-white" strokeWidth={2.1} aria-hidden="true" />
        </span>

        {/* Text content */}
        <span className="relative z-10 flex min-w-0 flex-1 flex-col text-left">
          <span className="text-[15.5px] leading-snug font-semibold tracking-[-0.01em] text-white sm:text-[16px]">
            Conheça nosso Espaço do Revendedor
          </span>
          <span className="mt-0.5 text-[12.5px] leading-snug font-normal text-white/80 sm:text-[13px]">
            Veja nossa localização e trace sua rota.
          </span>
        </span>

        {/* Discreet redirection arrow */}
        <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/85 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#D83292]/30 group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
        </span>
      </motion.a>
    </motion.nav>
  );
}
