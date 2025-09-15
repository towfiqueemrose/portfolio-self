/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'drive.google.com',
        },
        {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**", // সব path allow করবে
      },
      ],
    },
};

export default nextConfig;

