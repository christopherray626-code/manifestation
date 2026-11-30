import { router } from 'expo-router';
import { View } from 'react-native';

import { RotationPicker } from '@/components/goal-bits';
import { AppVersion } from '@/components/app-update';
import { MoveData } from '@/components/move-data';
import { ReminderList } from '@/components/reminder-list';
import { FontPicker } from '@/components/font-picker';
import { ThemePicker } from '@/components/theme-picker';
import { Card, Chip, ChipRow, Field, Icon, Screen, Section, Txt, useTheme } from '@/components/ui';
import { BILLING_LIVE } from '@/lib/premium';
import { useStore } from '@/lib/store';
import { DEFAULT_GOAL_MIN, streakOf } from '@/lib/streak';

export default function YouScreen() {
  const t = useTheme();
  const { settings, updateSettings } = useStore();

  return (
    <Screen>
      <Txt variant="display">Settings</Txt>

      <Card onPress={() => router.push('/streak')}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <Icon name="flame-outline" size={22} color={t.colors.accent} />
          <View style={{ flex: 1 }}>
            <Txt variant="medium">Streak and daily goal</Txt>
            <Txt variant="muted">{`${streakOf(settings.listenDays)}-day streak · ${settings.dailyGoalMin ?? DEFAULT_GOAL_MIN} min a day`}</Txt>
          </View>
          <Icon name="chevron-forward" size={18} color={t.colors.muted} />
        </View>
      </Card>

      <Section label="Your name">
        <Field
          value={settings.name}
          onChangeText={(name) => updateSettings({ name })}
          placeholder="What should we call you?"
          autoCapitalize="words"
          // Keeps Chrome from popping its name/email autofill bar over the tabs.
          autoComplete="off"
          importantForAutofill="no"
        />
      </Section>

      <Section label="Reminders">
        <ReminderList />
      </Section>

      <Section label="Theme">
        <ThemePicker />
      </Section>

      <Section label="Affirmation font">
        <FontPicker />
      </Section>

      <Section label="When you add a new manifestation">
        <Card>
          <RotationPicker
            value={settings.defaultRotation}
            onChange={(patch) => updateSettings({ defaultRotation: { ...settings.defaultRotation, ...patch } })}
          />
        </Card>
      </Section>

      <Section label="Feel">
        <ChipRow>
          <Chip label="Vibrations on" selected={settings.haptics !== false} onPress={() => updateSettings({ haptics: true })} />
          <Chip label="Off" selected={settings.haptics === false} onPress={() => updateSettings({ haptics: false })} />
        </ChipRow>
      </Section>

      <Section label="Other apps">
        <ChipRow>
          <Chip
            label="Keep playing with them"
            selected={settings.mixWithOthers !== false}
            onPress={() => updateSettings({ mixWithOthers: true })}
          />
          <Chip label="Pause for them" selected={settings.mixWithOthers === false} onPress={() => updateSettings({ mixWithOthers: false })} />
        </ChipRow>
      </Section>

      <Section
        label="Move your data"
        info="Moves your manifestations, mixes, journal and settings between the website and the phone app. Photos and recordings of your own voice stay on the device they were made on.">
        <MoveData />
      </Section>

      <Section label="Developer mode">
        <ChipRow>
          <Chip label="On" selected={!!settings.devMode} onPress={() => updateSettings({ devMode: true })} />
          <Chip label="Off" selected={!settings.devMode} onPress={() => updateSettings({ devMode: false })} />
        </ChipRow>
        {settings.devMode && (
          <Card onPress={() => router.push('/dev')}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <Icon name="create-outline" size={22} color={t.colors.accent} />
              <View style={{ flex: 1 }}>
                <Txt variant="medium">Edit ready-made tracks</Txt>
                <Txt variant="muted">{`${Object.keys(settings.trackEdits ?? {}).length} rewritten`}</Txt>
              </View>
              <Icon name="chevron-forward" size={18} color={t.colors.muted} />
            </View>
          </Card>
        )}
      </Section>

      <Card onPress={() => router.push('/paywall')}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <Icon name="star-outline" size={22} color={t.colors.accent} />
          <View style={{ flex: 1 }}>
            <Txt variant="medium">Premium</Txt>
            <Txt variant="muted">{BILLING_LIVE ? 'Every voice, your own voice, as many manifestations as you want' : 'Everything is free for now'}</Txt>
          </View>
          <Icon name="chevron-forward" size={18} color={t.colors.muted} />
        </View>
      </Card>


      <AppVersion />

      <Txt variant="muted" style={{ textAlign: 'center', marginTop: 8 }}>
        Everything you write stays on this phone.
      </Txt>
    </Screen>
  );
}
