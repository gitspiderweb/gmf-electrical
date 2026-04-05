import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './app/**/*.{ts,tsx}',
        './components/**/*.{ts,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                // Caterpillar Yellow
                yellow: {
                    50: '#FFFAE6',
                    100: '#FFF3B8',
                    200: '#FFE96B',
                    300: '#FFDE38',
                    400: '#FFD41F',
                    500: '#FFCD11', // CAT Yellow
                    600: '#D4A900',
                    700: '#A37F00',
                    800: '#735900',
                    900: '#423300',
                },
                // Complementary Industrial Red
                red: {
                    50: '#FCE8EC',
                    100: '#F5BEC6',
                    200: '#EC8898',
                    300: '#E0526B',
                    400: '#D42A47',
                    500: '#C41230', // CAT-pair Red
                    600: '#A00E27',
                    700: '#7C0A1E',
                    800: '#580715',
                    900: '#34040C',
                },
            },
        },
    },
    plugins: [],
}

export default config
