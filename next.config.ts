import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Turbopack workspace kökünü proje dizinine sabitler; repo dışındaki
  // kilit dosyalarının kök tahminini etkilemesini önler.
  turbopack: {
    root: __dirname,
  },
}

export default nextConfig
