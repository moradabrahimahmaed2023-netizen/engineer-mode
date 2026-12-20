import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Platform,
  ToastAndroid,
} from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { COLORS, SPACING, RADIUS } from './src/theme';
import { ENTRIES, PROCESSORS, BRANDS, WARNING_AR, type EngineerEntry } from './src/data/engineerModes';
import { detectDevice, telUrl } from './src/lib/detectDevice';
import { dialCode } from './src/lib/actions';
import EntryCard from './src/components/EntryCard';

type TabKey = 'processor' | 'brand';

const device = detectDevice();

/** Most-likely engineer mode code for the detected brand. */
function quickLaunchEntry(): EngineerEntry | null {
  if (!device.brandKey) return null;
  const primary = ENTRIES.find(
    (e) => e.brands.includes(device.brandKey) && e.type === 'ussd' && e.dangerLevel === 'danger'
  );
  if (primary) return primary;
  return ENTRIES.find((e) => e.brands.includes(device.brandKey) && e.type === 'ussd') ?? null;
}

export default function App() {
  const [tab, setTab] = useState<TabKey>('processor');
  const [selectedProcessor, setSelectedProcessor] = useState<string>(PROCESSORS[0]);
  const [selectedBrand, setSelectedBrand] = useState<string>(BRANDS[0]);
  const [query, setQuery] = useState('');

  const quickEntry = quickLaunchEntry();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q) {
      return ENTRIES.filter(
        (e) =>
          e.titleAr.toLowerCase().includes(q) ||
          e.descAr.toLowerCase().includes(q) ||
          (e.code ?? '').includes(q) ||
          (e.component ? `${e.component.packageName}/${e.component.className}`.toLowerCase().includes(q) : false) ||
          e.processors.some((p) => p.toLowerCase().includes(q)) ||
          e.brands.some((b) => b.toLowerCase().includes(q))
      );
    }
    if (tab === 'processor') {
      return ENTRIES.filter((e) => e.processors.includes(selectedProcessor));
    }
    return ENTRIES.filter((e) => e.brands.includes(selectedBrand));
  }, [query, tab, selectedProcessor, selectedBrand]);

  const handleQuickLaunch = async () => {
    if (!quickEntry?.code) return;
    const result = await dialCode(quickEntry.code);
    if (result === 'copied' && Platform.OS === 'android') {
      ToastAndroid.show('تم نسخ الكود — الصقه في تطبيق الهاتف', ToastAndroid.LONG);
    }
  };

  const chipStyle = (active: boolean) => [styles.chip, active && styles.chipActive];
  const chipTextStyle = (active: boolean) => [styles.chipText, active && styles.chipTextActive];

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
          {/* Title */}
          <Text style={styles.appTitle}>قائمة المهندس الشاملة</Text>
          <Text style={styles.appSubtitle}>Engineer Mode — دليل أكواد الفنيين</Text>

          {/* Device detection card */}
          <View style={styles.deviceCard}>
            <Text style={styles.deviceLabel}>هاتفك المكتشف</Text>
            <Text style={styles.deviceBrand}>{device.brandAr}</Text>
            <Text style={styles.deviceModel}>{device.modelAr}</Text>
            <View style={styles.chipsetRow}>
              <Text style={styles.chipsetIcon}>⚙️</Text>
              <Text style={styles.chipsetText}>{device.chipsetLikely}</Text>
            </View>
            {quickEntry?.code ? (
              <TouchableOpacity style={styles.quickBtn} onPress={handleQuickLaunch}>
                <Text style={styles.quickBtnText}>فتح سريع لهاتفي</Text>
                <Text style={styles.quickBtnCode}>{quickEntry.code}</Text>
              </TouchableOpacity>
            ) : null}
          </View>

          {/* Warning banner */}
          <View style={styles.warningBanner}>
            <Text style={styles.warningIcon}>⚠️</Text>
            <Text style={styles.warningText}>{WARNING_AR}</Text>
          </View>

          {/* Search */}
          <TextInput
            style={styles.search}
            placeholder="ابحث عن كود أو شركة أو معالج…"
            placeholderTextColor={COLORS.textMuted}
            value={query}
            onChangeText={setQuery}
            textAlign="right"
          />

          {/* Tabs */}
          <View style={styles.tabsRow}>
            <TouchableOpacity
              style={[styles.tab, tab === 'processor' && styles.tabActive]}
              onPress={() => {
                setTab('processor');
                setQuery('');
              }}
            >
              <Text style={[styles.tabText, tab === 'processor' && styles.tabTextActive]}>حسب المعالج</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, tab === 'brand' && styles.tabActive]}
              onPress={() => {
                setTab('brand');
                setQuery('');
              }}
            >
              <Text style={[styles.tabText, tab === 'brand' && styles.tabTextActive]}>حسب الشركة</Text>
            </TouchableOpacity>
          </View>

          {/* Chips */}
          {query.trim() === '' ? (
            <View style={styles.chipsWrap}>
              {(tab === 'processor' ? PROCESSORS : BRANDS).map((item) => {
                const active = tab === 'processor' ? item === selectedProcessor : item === selectedBrand;
                return (
                  <TouchableOpacity
                    key={item}
                    style={chipStyle(active)}
                    onPress={() => (tab === 'processor' ? setSelectedProcessor(item) : setSelectedBrand(item))}
                  >
                    <Text style={chipTextStyle(active)}>{item}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          ) : (
            <Text style={styles.resultCount}>{filtered.length} نتيجة للبحث</Text>
          )}

          {/* Entries */}
          {filtered.length === 0 ? (
            <Text style={styles.empty}>لا توجد نتائج مطابقة</Text>
          ) : (
            filtered.map((entry) => <EntryCard key={entry.id} entry={entry} />)
          )}

          <Text style={styles.footer}>الأكواد تعمل عبر تطبيق الهاتف (اتصال). قد تحظر بعض الأنظمة الكود تلقائيًا — استخدم زر النسخ في هذه الحالة.</Text>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  appTitle: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'right',
    writingDirection: 'rtl',
    lineHeight: 34,
    marginTop: SPACING.sm,
  },
  appSubtitle: {
    color: COLORS.cyan,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: SPACING.lg,
  },
  deviceCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.cyanDark,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  deviceLabel: {
    color: COLORS.textMuted,
    fontSize: 12,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: SPACING.xs,
  },
  deviceBrand: {
    color: COLORS.cyan,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  deviceModel: {
    color: COLORS.textMuted,
    fontSize: 13,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: SPACING.sm,
  },
  chipsetRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  chipsetIcon: {
    fontSize: 16,
  },
  chipsetText: {
    color: COLORS.amber,
    fontSize: 14,
    fontWeight: '700',
    flex: 1,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  quickBtn: {
    backgroundColor: COLORS.amberDark,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
  },
  quickBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
  },
  quickBtnCode: {
    color: '#fef3c7',
    fontSize: 13,
    marginTop: 4,
  },
  warningBanner: {
    backgroundColor: '#451a03',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.amberDark,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    flexDirection: 'row-reverse',
    alignItems: 'flex-start',
    gap: SPACING.sm,
  },
  warningIcon: {
    fontSize: 20,
  },
  warningText: {
    color: '#fde68a',
    fontSize: 13,
    lineHeight: 20,
    flex: 1,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  search: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    color: COLORS.text,
    padding: SPACING.md,
    fontSize: 15,
    marginBottom: SPACING.md,
  },
  tabsRow: {
    flexDirection: 'row-reverse',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  tab: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.bgCard,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: COLORS.cyanDark,
    borderColor: COLORS.cyan,
  },
  tabText: {
    color: COLORS.textMuted,
    fontSize: 14,
    fontWeight: '700',
  },
  tabTextActive: {
    color: '#fff',
  },
  chipsWrap: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  chip: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
  },
  chipActive: {
    backgroundColor: COLORS.cyanDark,
    borderColor: COLORS.cyan,
  },
  chipText: {
    color: COLORS.textMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  chipTextActive: {
    color: '#fff',
  },
  resultCount: {
    color: COLORS.textMuted,
    fontSize: 13,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: SPACING.md,
  },
  empty: {
    color: COLORS.textMuted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: SPACING.xl,
  },
  footer: {
    color: COLORS.textMuted,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: SPACING.lg,
  },
});
