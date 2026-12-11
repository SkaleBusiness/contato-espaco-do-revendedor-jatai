import {motion} from 'motion/react';
import {useState} from 'react';

export function SkaleSignature() {
  const [logoError, setLogoError] = useState(false);

  return (
    <motion.footer
      initial={{opacity: 0, y: 14}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.55, delay: 0.42, ease: [0.16, 1, 0.3, 1]}}
      className="mt-9 w-full"
    >
      <a
        href="https://www.instagram.com/skale.business/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Gestão em Marketing por Skale Marketing — Visitar Instagram"
        className="group relative grid min-h-[74px] w-full grid-cols-[1fr_auto_1fr] items-center gap-3.5 overflow-hidden rounded-[20px] border border-white/18 bg-white/[0.06] px-4 py-3.5 shadow-[0_12px_34px_-12px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-white/32 hover:bg-white/[0.1] hover:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.985] sm:gap-5 sm:px-6 sm:py-4"
      >
        {/* Subtle luminous top hairline */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />

        {/* Left: Phrase */}
        <div className="flex min-w-0 items-center justify-center">
          <p className="text-left text-[11.5px] leading-[1.45] font-normal text-white/85 transition-colors duration-200 group-hover:text-white sm:text-center sm:text-[12.5px]">
            Gestão em Marketing por{' '}
            <span className="font-semibold text-white">Skale Marketing</span>
          </p>
        </div>

        {/* Center: Thin & elegant vertical divider */}
        <div
          aria-hidden="true"
          className="h-9 w-px shrink-0 bg-gradient-to-b from-transparent via-white/35 to-transparent"
        />

        {/* Right: Official Skale Marketing logo (1920x1080 transparent canvas framed cleanly without distortion) */}
        <div className="flex items-center justify-center">
          {!logoError ? (
            <div className="flex h-[38px] w-[124px] items-center justify-center overflow-hidden sm:h-[42px] sm:w-[138px]">
              <img
                src="/assets/aistudio/logomarca_skale_ef9afbc7.png"
                alt="Skale Marketing"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-auto w-[154px] max-w-none shrink-0 transition-transform duration-200 group-hover:scale-[1.03] sm:w-[172px]"
              />
            </div>
          ) : (
            <span className="text-sm font-bold tracking-tight text-white">
              Skale Marketing
            </span>
          )}
        </div>
      </a>
    </motion.footer>
  );
}
