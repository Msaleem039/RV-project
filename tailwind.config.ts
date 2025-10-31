import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      screens: {
        'mdTab': '1100px',
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '5%',
          sm: '2%',
          lg: '3%',
          xl: '4%',
          '2xl': '1%'
        }

      },
      colors: {
        primary: {
          50: '#fff7ed',
          100: '#ffedd5',
          150: '#FF8E291A',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#F0A837',
          600: '#FFC83B',
          700: '#c2410c',
          800: '#9a3412',
          900: '#F4F4F4',
          950: '#431407',
          980: '#F1F1F1'
        },
        dark: {
          50: '#222222',
          80: "#222222BF",
          100: '#333333BF',
          200: '#333333',
          300: '#212121',
          400: '#292A28',
          500: '#282828',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#454545',
          900: '#3d3d3d',
          950: '#1a1a1a',
        },
        gray: {
          100: '#E1E1E63D',
          200: '#6F757E',
          300: '#050F24',
          400: '#E1E1E1',
          500: '#F5F5F5',
          550:'#D4D4D4',
          700:'#CCCCCC',
          600:'#979797'
        },
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        success: {
          DEFAULT: '#28803D',
          100:'#2DD683'
        },
        warning: {
          DEFAULT: '#F0A837',
        },
        error: {
          DEFAULT: '#C24153',
          100: '#FD6A6A'
        },
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },

      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.6s ease-out',
        'slide-in': 'slide-in 0.6s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
export default config;