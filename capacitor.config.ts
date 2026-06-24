import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.tryam.prototypeapp',
  appName: 'Tryam Prototype',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
