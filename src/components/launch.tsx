import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, StyleSheet, View } from 'react-native';

import { useTheme } from '@/components/ui';

/*
 * The launch animation in the phone app: a glow swells, the triquetra knot draws itself in loop by loop,
 * a shine passes over it, then it all lifts away. It sits over the app as it first appears, in the saved theme's colours, and is a short still version for
 * people who turn on Reduce motion.
 *
 * The phone has no way to animate a drawn line without a new native module, so the draw-in is a flipbook:
 * 60 white frames rendered from the web page's own animation (assets/images/launch-knot/, made by
 * design/logo-tools/knot-frames.cjs), tinted to the theme and stepped through on the native thread.
 */

const KNOT = require('@/assets/images/launch-knot.png');
const FRAMES = [
  require('@/assets/images/launch-knot/f00.png'),
  require('@/assets/images/launch-knot/f01.png'),
  require('@/assets/images/launch-knot/f02.png'),
  require('@/assets/images/launch-knot/f03.png'),
  require('@/assets/images/launch-knot/f04.png'),
  require('@/assets/images/launch-knot/f05.png'),
  require('@/assets/images/launch-knot/f06.png'),
  require('@/assets/images/launch-knot/f07.png'),
  require('@/assets/images/launch-knot/f08.png'),
  require('@/assets/images/launch-knot/f09.png'),
  require('@/assets/images/launch-knot/f10.png'),
  require('@/assets/images/launch-knot/f11.png'),
  require('@/assets/images/launch-knot/f12.png'),
  require('@/assets/images/launch-knot/f13.png'),
  require('@/assets/images/launch-knot/f14.png'),
  require('@/assets/images/launch-knot/f15.png'),
  require('@/assets/images/launch-knot/f16.png'),
  require('@/assets/images/launch-knot/f17.png'),
  require('@/assets/images/launch-knot/f18.png'),
  require('@/assets/images/launch-knot/f19.png'),
  require('@/assets/images/launch-knot/f20.png'),
  require('@/assets/images/launch-knot/f21.png'),
  require('@/assets/images/launch-knot/f22.png'),
  require('@/assets/images/launch-knot/f23.png'),
  require('@/assets/images/launch-knot/f24.png'),
  require('@/assets/images/launch-knot/f25.png'),
  require('@/assets/images/launch-knot/f26.png'),
  require('@/assets/images/launch-knot/f27.png'),
  require('@/assets/images/launch-knot/f28.png'),
  require('@/assets/images/launch-knot/f29.png'),
  require('@/assets/images/launch-knot/f30.png'),
  require('@/assets/images/launch-knot/f31.png'),
  require('@/assets/images/launch-knot/f32.png'),
  require('@/assets/images/launch-knot/f33.png'),
  require('@/assets/images/launch-knot/f34.png'),
  require('@/assets/images/launch-knot/f35.png'),
  require('@/assets/images/launch-knot/f36.png'),
  require('@/assets/images/launch-knot/f37.png'),
  require('@/assets/images/launch-knot/f38.png'),
  require('@/assets/images/launch-knot/f39.png'),
  require('@/assets/images/launch-knot/f40.png'),
  require('@/assets/images/launch-knot/f41.png'),
  require('@/assets/images/launch-knot/f42.png'),
  require('@/assets/images/launch-knot/f43.png'),
  require('@/assets/images/launch-knot/f44.png'),
  require('@/assets/images/launch-knot/f45.png'),
  require('@/assets/images/launch-knot/f46.png'),
  require('@/assets/images/launch-knot/f47.png'),
  require('@/assets/images/launch-knot/f48.png'),
  require('@/assets/images/launch-knot/f49.png'),
  require('@/assets/images/launch-knot/f50.png'),
  require('@/assets/images/launch-knot/f51.png'),
  require('@/assets/images/launch-knot/f52.png'),
  require('@/assets/images/launch-knot/f53.png'),
  require('@/assets/images/launch-knot/f54.png'),
  require('@/assets/images/launch-knot/f55.png'),
  require('@/assets/images/launch-knot/f56.png'),
  require('@/assets/images/launch-knot/f57.png'),
  require('@/assets/images/launch-knot/f58.png'),
  require('@/assets/images/launch-knot/f59.png'),
];
const DRAW_MS = 1350;
const GLOW = require('@/assets/images/launch-glow.png');

const EASE_OUT = Easing.bezier(0.22, 1, 0.36, 1);
const SIZE = 124;
export function Launch() {
  const t = useTheme();
  const [done, setDone] = useState(Platform.OS === 'web'); // the web page draws its own
  const [v] = useState(() => ({
    glow: new Animated.Value(0),
    star: new Animated.Value(0),
    shine: new Animated.Value(0),
    out: new Animated.Value(0),
  }));

  useEffect(() => {
    if (done) return;
    let stopped = false;
    AccessibilityInfo.isReduceMotionEnabled()
      .catch(() => false)
      .then((still) => {
        if (stopped) return;
        const timing = (value: Animated.Value, duration: number, easing = EASE_OUT, delay = 0) =>
          Animated.sequence([Animated.delay(delay), Animated.timing(value, { toValue: 1, duration, easing, useNativeDriver: true })]);
        if (still) {
          [v.glow, v.star].forEach((a) => a.setValue(1));
          Animated.sequence([Animated.delay(600), timing(v.out, 300)]).start(() => setDone(true));
          return;
        }
        Animated.parallel([
          timing(v.glow, 1100),
          // `star` is how far the knot has drawn itself in: steady, like the web page's line drawing.
          timing(v.star, DRAW_MS, Easing.linear, 0),
          timing(v.shine, 600, Easing.inOut(Easing.quad), 1400),
          timing(v.out, 550, Easing.bezier(0.4, 0, 0.2, 1), 1950),
        ]).start(() => setDone(true));
      });
    return () => {
      stopped = true;
    };
  }, [done, v]);

  if (done) return null;
  const ink = t.colors.accent;
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        {
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: t.colors.bg,
          opacity: v.out.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }),
          transform: [{ scale: v.out.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] }) }],
        },
      ]}>
      {/* The glow swells, then settles a little. */}
      <Animated.Image
        source={GLOW}
        tintColor={ink}
        style={{
          position: 'absolute',
          width: 300,
          height: 300,
          opacity: v.glow.interpolate({ inputRange: [0, 0.6, 1], outputRange: [0, 0.6, 0.42] }),
          transform: [{ scale: v.glow.interpolate({ inputRange: [0, 1], outputRange: [0.35, 1.15] }) }],
        }}
      />

      <View style={{ width: SIZE, height: SIZE, alignItems: 'center', justifyContent: 'center' }}>
        {/* The knot draws itself in, frame by frame (only the current frame shows), then a shine passes
            over it and it swells a touch as it all lifts away. */}
        <Animated.View style={{ width: SIZE, height: SIZE, transform: [{ scale: v.out.interpolate({ inputRange: [0, 1], outputRange: [1, 1.25] }) }] }}>
          {FRAMES.map((frame, i) => {
            const n = FRAMES.length;
            const last = i === n - 1;
            return (
              <Animated.Image
                key={i}
                source={frame}
                tintColor={ink}
                style={{
                  position: 'absolute',
                  width: SIZE,
                  height: SIZE,
                  opacity: v.star.interpolate({
                    inputRange: last ? [(i - 0.01) / n, i / n] : [(i - 0.01) / n, i / n, (i + 0.99) / n, (i + 1) / n],
                    outputRange: last ? [0, 1] : [0, 1, 1, 0],
                    extrapolate: 'clamp',
                  }),
                }}
              />
            );
          })}
          <Animated.Image
            source={KNOT}
            tintColor="#FFFFFF"
            style={{
              position: 'absolute',
              width: SIZE,
              height: SIZE,
              opacity: v.shine.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 0.5, 0] }),
            }}
          />
        </Animated.View>
      </View>
    </Animated.View>
  );
}
