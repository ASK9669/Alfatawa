import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.alfataawaa.mobile',
  appName: 'Al-Fataawaa',
  webDir: 'dist',
  android: {
    allowMixedContent: true,
  },
};

export default config;
