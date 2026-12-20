import { Platform } from 'react-native';
import * as Device from 'expo-device';

export interface DetectedDevice {
  brandAr: string;
  brandKey: string;
  modelAr: string;
  chipsetLikely: string;
  isAndroid: boolean;
  raw: string;
}

const BRAND_MAP: Array<{ keys: string[]; brandAr: string; brandKey: string; chipset: string }> = [
  { keys: ['samsung'], brandAr: 'سامسونج', brandKey: 'Samsung', chipset: 'Samsung Exynos أو Qualcomm Snapdragon (الأرجح)' },
  { keys: ['xiaomi', 'redmi', 'poco'], brandAr: 'شاومي / ريدمي / بوكو', brandKey: 'Xiaomi / Redmi / POCO', chipset: 'Qualcomm Snapdragon (الأرجح)' },
  { keys: ['oppo'], brandAr: 'أوبو', brandKey: 'Oppo / Realme / OnePlus', chipset: 'Qualcomm Snapdragon (الأرجح)' },
  { keys: ['realme'], brandAr: 'ريلمي', brandKey: 'Oppo / Realme / OnePlus', chipset: 'Qualcomm Snapdragon أو MediaTek (الأرجح)' },
  { keys: ['oneplus'], brandAr: 'ون بلس', brandKey: 'Oppo / Realme / OnePlus', chipset: 'Qualcomm Snapdragon (الأرجح)' },
  { keys: ['vivo', 'iqoo'], brandAr: 'فيفو / iQOO', brandKey: 'Vivo / iQOO', chipset: 'MediaTek أو Snapdragon (الأرجح)' },
  { keys: ['infinix'], brandAr: 'إنفينكس', brandKey: 'Infinix / Tecno / Itel', chipset: 'MediaTek (MTK) (الأرجح)' },
  { keys: ['tecno'], brandAr: 'تكنو', brandKey: 'Infinix / Tecno / Itel', chipset: 'MediaTek (MTK) (الأرجح)' },
  { keys: ['itel'], brandAr: 'إتيل', brandKey: 'Infinix / Tecno / Itel', chipset: 'Unisoc / MediaTek (الأرجح)' },
  { keys: ['huawei'], brandAr: 'هواوي', brandKey: 'Huawei / Honor', chipset: 'HiSilicon Kirin (الأرجح)' },
  { keys: ['honor'], brandAr: 'هونر', brandKey: 'Huawei / Honor', chipset: 'HiSilicon Kirin أو Snapdragon (الأرجح)' },
  { keys: ['motorola', 'moto'], brandAr: 'موتورولا', brandKey: 'Motorola', chipset: 'Qualcomm Snapdragon (الأرجح)' },
  { keys: ['sony'], brandAr: 'سوني', brandKey: 'Sony', chipset: 'Qualcomm Snapdragon (الأرجح)' },
  { keys: ['lg'], brandAr: 'إل جي', brandKey: 'LG', chipset: 'Qualcomm Snapdragon (الأرجح)' },
];

export function detectDevice(): DetectedDevice {
  const brand = String(Device.brand || '').toLowerCase();
  const manufacturer = String(Device.manufacturer || '').toLowerCase();
  const modelName = String(Device.modelName || Device.modelId || '');

  let match = BRAND_MAP.find((b) => brand.includes(b.keys[0]) || manufacturer.includes(b.keys[0]));
  if (!match) {
    match = BRAND_MAP.find((b) => b.keys.some((k) => brand.includes(k) || manufacturer.includes(k) || modelName.toLowerCase().includes(k)));
  }

  if (match) {
    return {
      brandAr: match.brandAr,
      brandKey: match.brandKey,
      modelAr: modelName || 'غير معروف',
      chipsetLikely: match.chipset,
      isAndroid: Platform.OS === 'android',
      raw: `${Device.brand} ${Device.modelName}`,
    };
  }

  return {
    brandAr: Device.brand || 'غير معروف',
    brandKey: '',
    modelAr: modelName || 'غير معروف',
    chipsetLikely: 'غير محدد — اختر المعالج يدويًا',
    isAndroid: Platform.OS === 'android',
    raw: `${Device.brand || ''} ${Device.modelName || ''}`.trim(),
  };
}

/** Encode a USSD code for a tel: URL. '#' must be %23, '*' is safe. */
export function telUrl(code: string): string {
  return `tel:${code.replace(/#/g, '%23')}`;
}
