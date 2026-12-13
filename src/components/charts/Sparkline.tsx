import Svg, { Polyline } from "react-native-svg";

type SparklineProps = {
  values: number[];
  width?: number;
  height?: number;
  color: string;
};

/** Tiny trend line for list rows. No axes, no labels. */
export function Sparkline({ values, width = 72, height = 28, color }: SparklineProps) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const points = values
    .map((v, i) => `${(i / (values.length - 1)) * width},${height - 2 - ((v - min) / span) * (height - 4)}`)
    .join(" ");
  return (
    <Svg width={width} height={height}>
      <Polyline points={points} fill="none" stroke={color} strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" />
    </Svg>
  );
}
