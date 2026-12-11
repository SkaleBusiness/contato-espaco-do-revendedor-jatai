import {motion} from 'motion/react';
import {useState} from 'react';

export function ProfileHeader() {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.header
      initial={{opacity: 0, y: 14}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
      className="flex flex-col items-center text-center"
    >
      {/* Circular Avatar (~120px) with luminous Grupo Boticário gradient ring */}
      <div className="relative mb-5 flex items-center justify-center">
        {/* Soft ambient aura behind avatar */}
        <div
          aria-hidden="true"
          className="animate-avatar-glow absolute -inset-2.5 rounded-full blur-md"
          style={{
            background:
              'conic-gradient(from 135deg, rgba(216, 50, 146, 0.72), rgba(152, 27, 50, 0.58), rgba(89, 53, 78, 0.55), rgba(0, 107, 99, 0.65), rgba(0, 168, 120, 0.72), rgba(216, 50, 146, 0.72))',
          }}
        />

        {/* Delicate luminous gradient ring */}
        <div
          className="relative rounded-full p-[2.5px] shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
          style={{
            background:
              'linear-gradient(135deg, #D83292 0%, #981B32 32%, #59354E 56%, #006B63 78%, #00A878 100%)',
          }}
        >
          <div className="h-[120px] w-[120px] overflow-hidden rounded-full bg-[#241022] ring-1 ring-white/25">
            {!imgError ? (
              <img
                src="/assets/aistudio/Marcas_do_Grupo_Botica_rio_b4cd6988.png"
                alt="Revendedores Grupo Boticário — Espaço do Revendedor Jataí – GO"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                className="flex h-full w-full flex-col items-center justify-center px-3 text-center"
                style={{
                  background:
                    'linear-gradient(135deg, #D83292 0%, #981B32 45%, #006B63 100%)',
                }}
              >
                <span className="text-[11px] font-light tracking-wide text-white/95">
                  Revendedores
                </span>
                <span className="text-xs font-bold tracking-tight text-white">
                  GrupoBoticário
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Identity lockup */}
      <p className="text-[15px] font-medium tracking-[0.04em] text-white/90 sm:text-base">
        Espaço do Revendedor
      </p>

      <h1 className="mt-1 bg-gradient-to-r from-white via-white to-white/90 bg-clip-text text-[26px] font-bold tracking-[0.14em] text-transparent drop-shadow-[0_2px_14px_rgba(216,50,146,0.28)] sm:text-[28px]">
        JATAÍ – GO
      </h1>

      {/* Subtle luminous hairline accent */}
      <div
        aria-hidden="true"
        className="my-4 h-px w-20"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(216,50,146,0.7) 30%, rgba(255,255,255,0.65) 50%, rgba(0,168,120,0.7) 70%, transparent 100%)',
        }}
      />

      {/* Main inspirational headline & complementary text */}
      <p className="max-w-[380px] text-[17px] leading-[1.45] font-semibold text-balance text-white sm:text-[18px]">
        Transforme sua paixão por beleza em novas oportunidades.
      </p>

      <p className="mt-2.5 max-w-[370px] text-[13.5px] leading-[1.6] font-light text-pretty text-white/80 sm:text-[14px]">
        Revenda as marcas que os brasileiros amam e construa novas possibilidades para o seu futuro.
      </p>
    </motion.header>
  );
}
