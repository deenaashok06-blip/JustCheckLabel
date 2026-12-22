/**
 * Copyright (c) 2026 Deena Ashok. All Rights Reserved.
 */
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.justcheck.scanner',
  appName: 'JustCheck',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
