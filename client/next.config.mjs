/** @type {import('next').NextConfig} */
import path from 'path'; // Import path from the 'path' module
const __dirname = new URL('.', import.meta.url).pathname; // Get current directory using import.meta.url

const nextConfig = {
  reactStrictMode: true,
  sassOptions: {
    includePaths: [path.join(__dirname, 'styles')],
    prependData: `@import "styles/main.scss";`,
},
};

export default nextConfig;
