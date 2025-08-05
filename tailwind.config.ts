import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        "./src/pages/**/*.{js, ts , jsx , tsx  , mdx}",
        "./src/sections/**/*.{js, ts , jsx , tsx  , mdx}",
        "./src/components/**/*.{js, ts , jsx , tsx  , mdx}",
        "./src/app/**/*.{js, ts , jsx , tsx  , mdx}"
    ],
    theme: {
        screens: {
            sm: "375px",
            md: "768px",
            lg: "1200px"
        },
        container: {
            center: true,
            padding: {
                DEFAULT: "1rem",
                md: "2rem"
            }
        },
        extend: {

            fontFamily: {
                sans: 'var(--font-sans)',
                serif: 'var(--font-serif)'
            },
            animation: {
                breath: 'breath 1.5s ease-in-out infinite',
                'bg-pulse': 'bg-pulse 3s ease-in-out infinite'
            },
            keyframes: {
                breath: {
                    '0%, 100%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.2)' }
                },
                'bg-pulse': {
                    '0%, 100%': {
                        'background-color': 'rgb(74, 222, 128)' // green-400
                    },
                    '50%': {
                        'background-color': 'rgb(22, 163, 74)' // green-600
                    }
                }
            }

        },
    },
    plugins: [],
};
export default config;