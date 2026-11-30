import { setAudioModeAsync } from 'expo-audio';
import { Platform } from 'react-native';

/*
 * How the app's sound gets along with other apps on the phone. Mixing (the default) never asks Android
 * for the sound to itself, so a YouTube video or a game can play over a tape and neither stops the other.
 * Not mixing takes the sound over instead: other apps pause, and a call or another app pauses the tape.
 */
let mix = true;

export function applyAudioMode(mixWithOthers = mix) {
  mix = mixWithOthers;
  if (Platform.OS === 'web') return;
  setAudioModeAsync({
    playsInSilentMode: true,
    shouldPlayInBackground: true,
    interruptionMode: mix ? 'mixWithOthers' : 'doNotMix',
  }).catch(() => {});
}
