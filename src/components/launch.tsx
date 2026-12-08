import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Image, Platform, StyleSheet, View } from 'react-native';

import { useTheme } from '@/components/ui';

/*
 * The launch animation in the phone app: a glow swells, the triquetra knot from the logo turns into
 * place with a shine, a ring ripples out, then it all lifts away. It sits over the app as it first
 * appears, in the saved theme's colours, and is a short still version for people who turn on Reduce
 * motion. The knot and glow are white images tinted to the theme (assets/images/launch-*.png); the web
 * page draws the same knot loop by loop (public/index.html).
 */

const KNOT = require('@/assets/images/launch-knot.png');
const GLOW = require('@/assets/images/launch-glow.png');

const OVERSHOOT = Easing.bezier(0.34, 1.56, 0.64, 1);
const EASE_OUT = Easing.bezier(0.22, 1, 0.36, 1);
const SIZE = 124;
export function Launch() {
  const t = useTheme();
  const [done, setDone] = useState(Platform.OS === 'web'); // the web page draws its own
  const [v] = useState(() => ({
    glow: new Animated.Value(0),
    star: new Animated.Value(0),
    shine: new Animated.Value(0),
    ring: new Animated.Value(0),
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
          timing(v.star, 1000, OVERSHOOT, 120),
          timing(v.ring, 900, EASE_OUT, 600),
          timing(v.shine, 700, Easing.inOut(Easing.quad), 950),
          timing(v.out, 550, Easing.bezier(0.4, 0, 0.2, 1), 1650),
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

      {/* A ring ripples out as the star lands. */}
      <Animated.View
        style={{
          position: 'absolute',
          width: 140,
          height: 140,
          borderRadius: 70,
          borderWidth: 1.5,
          borderColor: ink,
          opacity: v.ring.interpolate({ inputRange: [0, 0.15, 1], outputRange: [0, 0.6, 0] }),
          transform: [{ scale: v.ring.interpolate({ inputRange: [0, 1], outputRange: [0.5, 2.6] }) }],
        }}
      />

      <View style={{ width: SIZE, height: SIZE, alignItems: 'center', justifyContent: 'center' }}>
        {/* The knot turns into place with a soft bounce, pulses once with a shine, and swells a touch as it lifts. */}
        <Animated.View
          style={{
            transform: [
              { scale: v.star },
              { scale: v.shine.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.12, 1] }) },
              { scale: v.out.interpolate({ inputRange: [0, 1], outputRange: [1, 1.3] }) },
              { rotate: v.star.interpolate({ inputRange: [0, 1], outputRange: ['-60deg', '0deg'] }) },
            ],
          }}>
          <Image source={KNOT} tintColor={ink} style={{ width: SIZE * 0.92, height: SIZE * 0.92 }} />
          {/* The shine: a white copy of the knot that flashes over it. */}
          <Animated.Image
            source={KNOT}
            tintColor="#FFFFFF"
            style={{
              position: 'absolute',
              width: SIZE * 0.92,
              height: SIZE * 0.92,
              opacity: v.shine.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 0.55, 0] }),
            }}
          />
        </Animated.View>
      </View>
    </Animated.View>
  );
}
