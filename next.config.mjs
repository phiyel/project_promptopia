/** @type {import('next').NextConfig} */
const nextConfig = {
    // Enable Turbopack
    experimental: {
       // turbo: true, // Enable Turbopack
    },
    serverExternalPackages: ['mongoose'],
    images: {
       // domains: ['lh3.googleusercontent.com'],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '**.googleusercontent.com',
                pathname: '/**',
            },
            // Add other remote patterns as needed
        ],
        
    },
    // webpack(config) {
    //     config.experiments = { 
    //         ...config.experiments,
    //         topLevelAwait: true 
    //     };
    //     return config;
    // },
};

export default nextConfig;
