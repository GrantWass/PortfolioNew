/** @type {import('next').NextConfig} */
const nextConfig = {
  // Addresses that used to exist.
  async redirects() {
    return [
      { source: "/project/old-portfolio", destination: "/", permanent: true },
      { source: "/:job(google|signature|garmin|kiewit|speedway)", destination: "/#work", permanent: true },
      { source: "/Resume.pdf", destination: "/Resume_2026.pdf", permanent: false },
      { source: "/Resume_2025.pdf", destination: "/Resume_2026.pdf", permanent: false },
    ];
  },
};

export default nextConfig;
