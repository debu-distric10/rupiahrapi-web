import { useId } from "react";

/**
 * Logo Tumpuk RupiahRapi (Desain 2.0, `desain-2/panduan/assets/Logo/tanda.svg`
 * & `tanda-gelap.svg`): tiga kartu bertumpuk (mint, jambu, depan) dengan celah
 * tembus dan satu chip. Otomatis mengikuti tema terang/gelap lewat variabel CSS.
 */
export function Logo({ size = 36 }: { size?: number }) {
  const uid = useId();
  const maskA = `${uid}-a`;
  const maskB = `${uid}-b`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Logo RupiahRapi"
    >
      <defs>
        <mask
          id={maskA}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="64"
          height="64"
        >
          <rect width="64" height="64" fill="#fff" />
          <rect
            x="12"
            y="17"
            width="44"
            height="29"
            rx="6"
            transform="rotate(-4 34 31)"
            fill="#000"
            stroke="#000"
            strokeWidth="3"
          />
          <rect
            x="10"
            y="27"
            width="44"
            height="29"
            rx="6"
            fill="#000"
            stroke="#000"
            strokeWidth="3"
          />
        </mask>
        <mask
          id={maskB}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="64"
          height="64"
        >
          <rect width="64" height="64" fill="#fff" />
          <rect
            x="10"
            y="27"
            width="44"
            height="29"
            rx="6"
            fill="#000"
            stroke="#000"
            strokeWidth="3"
          />
        </mask>
      </defs>
      <rect
        x="14"
        y="8"
        width="44"
        height="29"
        rx="6"
        transform="rotate(-8 36 22)"
        fill="var(--logo-back, #7fe0c4)"
        mask={`url(#${maskA})`}
      />
      <rect
        x="12"
        y="17"
        width="44"
        height="29"
        rx="6"
        transform="rotate(-4 34 31)"
        fill="var(--accent, #ff8fa3)"
        mask={`url(#${maskB})`}
      />
      <rect
        x="10"
        y="27"
        width="44"
        height="29"
        rx="6"
        fill="var(--logo-front, #0b3f3a)"
      />
      <rect
        x="16"
        y="34"
        width="8"
        height="6.5"
        rx="1.6"
        fill="var(--logo-chip, #fff4e6)"
      />
    </svg>
  );
}
