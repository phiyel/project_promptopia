/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        // appDir: true,
        // serverComponentsExternalPackages: ['mongoose'],
    },
    images: {
      //  domains: ['lh3.googleusercontent.com'],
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
