import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "cl.vmelectric.app",
  appName: "VMElectric",
  webDir: "out",
  server: {
    androidScheme: "https",
  },
};

export default config;
