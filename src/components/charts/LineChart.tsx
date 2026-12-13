import { useState } from "react";
import { View, type GestureResponderEvent, type LayoutChangeEvent } from "react-native";
import Svg, { Circle, Defs, Line, LinearGradient, Path, Stop } from "react-native-svg";

type LineChartProps = {
  values: number[];
  color: string;
  height?: number;
  /** Called with the point under the finger while dragging, and null on release. */
  onScrub?: (index: number | null) => void;
};

/**
 * Price chart: a smooth line with a soft fill below it.
 * Press and drag to scrub: a marker follows your finger and onScrub reports the point.
 */
export function LineChart({ values, color, height = 200, onScrub }: LineChartProps) {
  const [width, setWidth] = useState(0);
  const [active, setActive] = useState<number | null>(null);

  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pad = 8;
  const x = (i: number) => (i / (values.length - 1)) * width;
  const y = (v: number) => pad + (1 - (v - min) / span) * (height - pad * 2);

  const line = values.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `${line} L${width},${height} L0,${height} Z`;

  const indexAt = (event: GestureResponderEvent) => {
    const px = Math.max(0, Math.min(width, event.nativeEvent.locationX));
    return Math.round((px / width) * (values.length - 1));
  };
  const scrub = (event: GestureResponderEvent) => {
    const i = indexAt(event);
    setActive(i);
    onScrub?.(i);
  };
  const release = () => {
    setActive(null);
    onScrub?.(null);
  };

  return (
    <View
      style={{ height }}
      onLayout={(e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)}
      onStartShouldSetResponder={() => true}
      onMoveShouldSetResponder={() => true}
      onResponderGrant={scrub}
      onResponderMove={scrub}
      onResponderRelease={release}
      onResponderTerminate={release}
    >
      {width > 0 ? (
        <Svg width={width} height={height}>
          <Defs>
            <LinearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={color} stopOpacity={0.22} />
              <Stop offset="1" stopColor={color} stopOpacity={0} />
            </LinearGradient>
          </Defs>
          <Path d={area} fill="url(#chartFill)" />
          <Path d={line} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
          {active !== null ? (
            <>
              <Line x1={x(active)} x2={x(active)} y1={0} y2={height} stroke={color} strokeOpacity={0.35} strokeDasharray="4 4" />
              <Circle cx={x(active)} cy={y(values[active]!)} r={5} fill={color} />
            </>
          ) : (
            <Circle cx={x(values.length - 1)} cy={y(values[values.length - 1]!)} r={4} fill={color} />
          )}
        </Svg>
      ) : null}
    </View>
  );
}
