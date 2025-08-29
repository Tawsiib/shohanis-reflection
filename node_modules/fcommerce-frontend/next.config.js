/** @type {import('next').NextConfig} */
const nextConfig = {
  // Step 1: Test experimental features
  experimental: {
    // Enable modern React features
    serverComponentsExternalPackages: ['@fcommerce/ui'],
  },
  
  // Step 2: Test image optimization
  images: {
    domains: ['localhost', 'fcommerce.test', 'images.unsplash.com'],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [360, 480, 720, 1080, 1440, 1920], // Match our responsive breakpoints
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384], // Optimized sizes for different devices
  },
  
  // Step 3: Test API rewrites
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:8000/api/:path*',
      },
    ];
  },
  
  // Step 4: Test performance optimizations
  compress: true,
  poweredByHeader: false,
  
  // Step 5: Test webpack optimizations
  webpack: (config, { dev, isServer }) => {
    // Optimize bundle size
    if (!dev && !isServer) {
      config.optimization.splitChunks.chunks = 'all';
    }
    
    return config;
  },
  
  // Keep disabled for now
  swcMinify: false,
};

module.exports = nextConfig;
