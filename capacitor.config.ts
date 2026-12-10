import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.shami.accountant.v18',
  appName: 'المحاسب الشخصي v18',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    Filesystem: {
      androidPublicStorage: true
    }
  },
  android: {
    allowMixedContent: true
  }
};

export default config;
