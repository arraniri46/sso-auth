import { heroui } from '@heroui/theme'
import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
        './node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                // background: 'var(--background)',
                // foreground: 'var(--foreground)',
                primary: 'rgb(var(--primary) / <alpha-value>)',
                secondary: 'rgb(var(--secondary) / <alpha-value>)',
                tertiary: 'rgb(var(--tertiary) / <alpha-value>)',
                light: 'rgb(var(--light) / <alpha-value>)',
                dark: 'rgb(var(--dark) / <alpha-value>)',
            },
            container: {
                center: true,
                padding: '2rem',
                screens: {
                    sm: '640px',
                    md: '768px',
                    lg: '1024px',
                    xl: '1200px',
                    '2xl': '1280px',
                },
            },
            fontFamily: {
                inter: ['Inter', 'sans-serif'],
                'public-sans': ['Public Sans', 'sans-serif'],
            },
        },
    },
    plugins: [
        heroui({
            layout: {
                borderWidth: {
                    small: '1px',
                    medium: '1px',
                    large: '2px',
                },
                radius: {
                    small: '4px',
                    medium: '5px',
                    large: '6px',
                },
            },
        }),
    ],
}
export default config
