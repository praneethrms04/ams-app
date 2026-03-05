import type { ExpoConfig } from 'expo/config';

const defineConfig = (): ExpoConfig => ({
  name: 'AMS',
  slug: 'ams-app',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'light',
  scheme: 'ams',
  splash: {
    image: './assets/splash-icon.png',
    resizeMode: 'contain',
    backgroundColor: '#ffffff',
  },
  assetBundlePatterns: ['**/*'],
  ios: {
    supportsTablet: false,
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './assets/splash-icon.png',
      backgroundColor: '#ffffff',
    },
    package: 'com.example.amsapp',
  },
  web: {
    bundler: 'metro',
    favicon: './assets/favicon.png',
  },
  extra: {
    API_BASE_URL: process.env.API_BASE_URL ?? 'https://your-api.example.com/api/v1',
  },
  experiments: {
    typedRoutes: true,
  },
});

export default defineConfig;

