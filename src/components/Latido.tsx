type Props = {
  className?: string;
  conRayito?: boolean;
  strokeWidth?: number;
};

// Único lugar donde vive el path del latido (regla de identidad). ECG a mano,
// nunca la onda perfecta de monitor. Con `conRayito`, un segundo trazo #FF2412
// viaja por la línea al ritmo irregular del taller (tum-tum, pausa, tum).
export const LATIDO_PATH =
  'M0 28 L26 28 C30 28 31 24.5 34 24.5 C37 24.5 38 28 42 28 L51 28 L56 33 L62 6 L68 45 L73 23 L78 28 C85 28 87 20.5 92 20.5 C97 20.5 99 28 105 28 L150 28';

export const LATIDO_DASH = 270;

export default function Latido({ className, conRayito = false, strokeWidth = 3 }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 150 50"
      fill="none"
      aria-hidden="true"
      style={{ overflow: 'visible' }}
    >
      <path
        className={conRayito ? 'latido-base' : undefined}
        d={LATIDO_PATH}
        stroke="#FF5B35"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={LATIDO_DASH}
        strokeDashoffset={conRayito ? LATIDO_DASH : 0}
      />
      {conRayito && (
        <path
          className="latido-rayito"
          d={LATIDO_PATH}
          stroke="#FF2412"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="34 236"
          strokeDashoffset={LATIDO_DASH}
        />
      )}
    </svg>
  );
}
