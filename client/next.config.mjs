/** @type {import('next').NextConfig} */
import path from 'path'; // Import path from the 'path' module
const __dirname = new URL('.', import.meta.url).pathname; // Get current directory using import.meta.url

const nextConfig = {
  reactStrictMode: true,
  sassOptions: {
    includePaths: [path.join(__dirname, 'styles')],
    prependData: `@import "styles/main.scss";`,
  },
  async rewrites() {
    if (process.env.NODE_ENV === 'development') {
      return [
        {
          source: '/api/:path*',
          destination: 'http://localhost:4000/api/:path*', // Proxy to Backend
        },
      ];
    }
    return [];
  },
};

export default nextConfig;
