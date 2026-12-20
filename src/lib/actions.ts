import { Platform, ToastAndroid } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import * as Linking from 'expo-linking';
import * as IntentLauncher from 'expo-intent-launcher';
import { telUrl } from './detectDevice';
import type { EngineerEntry } from '../data/engineerModes';

/** Open the phone dialer with the USSD code pre-filled; fall back to copying. */
export async function dialCode(code: string): Promise<'dialed' | 'copied'> {
  const url = telUrl(code);
  try {
    const ok = await Linking.canOpenURL(url);
    if (ok) {
      await Linking.openURL(url);
      return 'dialed';
    }
  } catch {
    // fall through to copy
  }
  await Clipboard.setStringAsync(code);
  return 'copied';
}

/** Copy text to clipboard (awaited so the toast appears after the write). */
export async function copyText(text: string): Promise<void> {
  await Clipboard.setStringAsync(text);
}

/** Try to launch a hidden system activity; on failure show an Arabic toast. */
export async function launchIntent(entry: EngineerEntry): Promise<'launched' | 'failed' | 'web'> {
  if (Platform.OS !== 'android' || !entry.component) {
    if (entry.component) {
      await copyText(`${entry.component.packageName}/${entry.component.className}`);
    }
    return 'web';
  }
  try {
    await IntentLauncher.startActivityAsync('android.intent.action.MAIN', {
      packageName: entry.component.packageName,
      className: entry.component.className,
    });
    return 'launched';
  } catch {
    ToastAndroid.show('هذا النشاط غير مدعوم أو محظور على هذا النظام', ToastAndroid.LONG);
    return 'failed';
  }
}
