/** @type {import('next').NextConfig} */
const nextConfig = {
  // Transpile the design system package so CSS Modules work
  transpilePackages: ['@yourorg/ui'],

  // Forward environment variables to the client safely
  env: {
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME ?? 'My App',
  },
};

module.exports = nextConfig;
