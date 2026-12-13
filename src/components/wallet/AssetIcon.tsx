import { useId } from "react";
import Svg, { Circle, ClipPath, Defs, G, Path } from "react-native-svg";

import type { AssetCode } from "@/types/wallet";

/**
 * Real asset logos, drawn as vectors so they stay sharp at any size and work offline.
 * - Bitcoin and Tether: from the cryptocurrency-icons set (CC0, public domain).
 * - Ghana Cedi: the flag of Ghana (from flag-icons, MIT), cropped to a circle.
 * Credits are listed in CREDITS.md.
 */

function BitcoinLogo({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Circle cx={16} cy={16} r={16} fill="#F7931A" />
      <Path
        fill="#FFF"
        d="M23.189 14.02c.314-2.096-1.283-3.223-3.465-3.975l.708-2.84-1.728-.43-.69 2.765c-.454-.114-.92-.22-1.385-.326l.695-2.783L15.596 6l-.708 2.839c-.376-.086-.746-.17-1.104-.26l.002-.009-2.384-.595-.46 1.846s1.283.294 1.256.312c.7.175.826.638.805 1.006l-.806 3.235c.048.012.11.03.18.057l-.183-.045-1.13 4.532c-.086.212-.303.531-.793.41.018.025-1.256-.313-1.256-.313l-.858 1.978 2.25.561c.418.105.828.215 1.231.318l-.715 2.872 1.727.43.708-2.84c.472.127.93.245 1.378.357l-.706 2.828 1.728.43.715-2.866c2.948.558 5.164.333 6.097-2.333.752-2.146-.037-3.385-1.588-4.192 1.13-.26 1.98-1.003 2.207-2.538zm-3.95 5.538c-.533 2.147-4.148.986-5.32.695l.95-3.805c1.172.293 4.929.872 4.37 3.11zm.535-5.569c-.487 1.953-3.495.96-4.47.717l.86-3.45c.975.243 4.118.696 3.61 2.733z"
      />
    </Svg>
  );
}

function TetherLogo({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Circle cx={16} cy={16} r={16} fill="#26A17B" />
      <Path
        fill="#FFF"
        d="M17.922 17.383v-.002c-.11.008-.677.042-1.942.042-1.01 0-1.721-.03-1.971-.042v.003c-3.888-.171-6.79-.848-6.79-1.658 0-.809 2.902-1.486 6.79-1.66v2.644c.254.018.982.061 1.988.061 1.207 0 1.812-.05 1.925-.06v-2.643c3.88.173 6.775.85 6.775 1.658 0 .81-2.895 1.485-6.775 1.657m0-3.59v-2.366h5.414V7.819H8.595v3.608h5.414v2.365c-4.4.202-7.709 1.074-7.709 2.118 0 1.044 3.309 1.915 7.709 2.118v7.582h3.913v-7.584c4.393-.202 7.694-1.073 7.694-2.116 0-1.043-3.301-1.914-7.694-2.117"
      />
    </Svg>
  );
}

function GhanaCediLogo({ size }: { size: number }) {
  // Each logo needs its own clip id: on the web, a shared id can point at a hidden screen's copy.
  const clipId = `kora-gh-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <Svg width={size} height={size} viewBox="0 0 512 512">
      <Defs>
        <ClipPath id={clipId}>
          <Circle cx={256} cy={256} r={256} />
        </ClipPath>
      </Defs>
      <G clipPath={`url(#${clipId})`}>
        <Path fill="#006b3f" d="M0 0h512v512H0z" />
        <Path fill="#fcd116" d="M0 0h512v341.3H0z" />
        <Path fill="#ce1126" d="M0 0h512v170.7H0z" />
        <Path fill="#000001" d="m256 170.7 55.5 170.6L166.3 236h179.4L200.6 341.3z" />
      </G>
      {/* Hairline ring so the flag's edge reads on both black and porcelain backgrounds. */}
      <Circle cx={256} cy={256} r={250} fill="none" stroke="#000" strokeOpacity={0.12} strokeWidth={12} />
    </Svg>
  );
}

const LOGOS: Record<AssetCode, (props: { size: number }) => React.JSX.Element> = {
  GHS: GhanaCediLogo,
  USDT: TetherLogo,
  BTC: BitcoinLogo,
};

/** Round asset logo: Ghana flag for GH₵, Tether for USDT, Bitcoin for BTC. */
export function AssetIcon({ code, size = 40 }: { code: AssetCode; size?: number }) {
  const Logo = LOGOS[code];
  return <Logo size={size} />;
}
