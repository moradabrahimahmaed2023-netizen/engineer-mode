import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  ToastAndroid,
} from 'react-native';
import { COLORS, SPACING, RADIUS } from '../theme';
import { dialCode, copyText, launchIntent } from '../lib/actions';
import type { EngineerEntry } from '../data/engineerModes';

const DANGER_LABEL: Record<EngineerEntry['dangerLevel'], { text: string; color: string }> = {
  safe: { text: 'آمن', color: COLORS.green },
  caution: { text: 'حذر', color: COLORS.amber },
  danger: { text: 'خطر', color: COLORS.red },
};

interface Props {
  entry: EngineerEntry;
}

export default function EntryCard({ entry }: Props) {
  const [pressed, setPressed] = useState(false);
  const danger = DANGER_LABEL[entry.dangerLevel];

  const handleDial = async () => {
    if (!entry.code) return;
    const result = await dialCode(entry.code);
    if (result === 'copied') {
      const msg = 'تم نسخ الكود — الصقه في تطبيق الهاتف';
      if (Platform.OS === 'android') ToastAndroid.show(msg, ToastAndroid.LONG);
    }
  };

  const handleCopy = async () => {
    const value = entry.code ?? `${entry.component?.packageName}/${entry.component?.className}`;
    await copyText(value);
    const msg = entry.code ? 'تم نسخ الكود' : 'تم نسخ اسم النشاط';
    if (Platform.OS === 'android') ToastAndroid.show(msg, ToastAndroid.SHORT);
  };

  const handleLaunch = async () => {
    const result = await launchIntent(entry);
    if (result === 'web') {
      const msg = 'فتح الأنشطة يتطلب تطبيق أندرويد — تم نسخ اسم النشاط';
      if (Platform.OS === 'android') ToastAndroid.show(msg, ToastAndroid.LONG);
    }
  };

  return (
    <View
      style={[styles.card, pressed && styles.cardPressed]}
      onStartShouldSetResponder={() => {
        setPressed(true);
        return false;
      }}
    >
      <View style={styles.headerRow}>
        <Text style={styles.title}>{entry.titleAr}</Text>
        <View style={[styles.badge, { borderColor: danger.color }]}>
          <Text style={[styles.badgeText, { color: danger.color }]}>{danger.text}</Text>
        </View>
      </View>
      <Text style={styles.desc}>{entry.descAr}</Text>
      {entry.code ? <Text style={styles.code}>{entry.code}</Text> : null}
      {entry.component ? (
        <Text style={styles.code}>
          {entry.component.packageName}/{entry.component.className}
        </Text>
      ) : null}
      <View style={styles.actionsRow}>
        {entry.code ? (
          <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={handleDial}>
            <Text style={styles.btnTextPrimary}>تشغيل الكود</Text>
          </TouchableOpacity>
        ) : null}
        {entry.component ? (
          <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={handleLaunch}>
            <Text style={styles.btnTextPrimary}>فتح مباشر</Text>
          </TouchableOpacity>
        ) : null}
        <TouchableOpacity style={[styles.btn, styles.btnSecondary]} onPress={handleCopy}>
          <Text style={styles.btnTextSecondary}>نسخ</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  cardPressed: {
    backgroundColor: COLORS.bgCardHover,
  },
  headerRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  title: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
    textAlign: 'right',
    writingDirection: 'rtl',
    lineHeight: 24,
  },
  badge: {
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    marginLeft: SPACING.sm,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  desc: {
    color: COLORS.textMuted,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: SPACING.sm,
  },
  code: {
    color: COLORS.cyan,
    fontSize: 14,
    fontWeight: '600',
    fontFamily: Platform.select({ android: 'monospace', ios: 'Menlo', default: 'monospace' }),
    backgroundColor: COLORS.bg,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    marginBottom: SPACING.sm,
    textAlign: 'center',
    overflow: 'hidden',
  },
  actionsRow: {
    flexDirection: 'row-reverse',
    gap: SPACING.sm,
  },
  btn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 40,
  },
  btnPrimary: {
    backgroundColor: COLORS.cyanDark,
  },
  btnSecondary: {
    backgroundColor: COLORS.bg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  btnTextPrimary: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  btnTextSecondary: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '700',
  },
});
