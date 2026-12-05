const fs = require('fs');
const path = require('path');

const webFile = path.join(__dirname, 'node_modules/expo-haptics/build/ExpoHaptics.web.js');

console.log('Patching', webFile);

const webContent = `
import { NotificationFeedbackType, ImpactFeedbackStyle } from './Haptics.types';

export default {
  async notificationAsync(_type) {
    // No-op on web
  },
  async impactAsync(_style) {
    // No-op on web
  },
  async selectionAsync() {
    // No-op on web
  }
};
`;

fs.writeFileSync(webFile, webContent);
console.log('Patched ExpoHaptics.web.js to no-op');
