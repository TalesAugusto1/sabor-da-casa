import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

// Web-safe haptics wrapper
export const safeHaptics = {
  impactAsync: async (style: any) => {
    if (Platform.OS === 'web') return;
    try {
      await Haptics.impactAsync(style);
    } catch (e) {
      // Silently fail on web
    }
  },
  notificationAsync: async (type: any) => {
    if (Platform.OS === 'web') return;
    try {
      await Haptics.notificationAsync(type);
    } catch (e) {
      // Silently fail on web
    }
  }
};
