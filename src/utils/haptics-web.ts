// Web-safe stub for expo-haptics that React Navigation might import
export const ImpactFeedbackStyle = {
  Light: 'light',
  Medium: 'medium',
  Heavy: 'heavy',
  Rigid: 'rigid',
  Soft: 'soft',
};

export const NotificationFeedbackType = {
  Success: 'success',
  Warning: 'warning',
  Error: 'error',
};

export const impactAsync = async (_style?: any) => {
  // No-op on web
};

export const notificationAsync = async (_type?: any) => {
  // No-op on web
};

export const selectionAsync = async () => {
  // No-op on web
};
