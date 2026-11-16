/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // The boot camp page was retired; send old links (e.g. flier QR codes) home.
    return [{ source: '/bootcamp', destination: '/', permanent: false }];
  },
};
module.exports = nextConfig;
