
import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				// Sovereign Luxury Palettes: Navy Mirage & Royal Onyx
				'navy-mirage': {
					'dark': '#141E30',
					'DEFAULT': '#243B55',
					'mid': '#243B55',
					'light': '#35577D',
					'surface': '#182538',
					'accent': '#456F9E',
					'border': 'rgba(53, 87, 125, 0.35)',
					'glow': 'rgba(53, 87, 125, 0.5)',
				},
				'royal-onyx': {
					'dark': '#0F2027',
					'DEFAULT': '#203A43',
					'mid': '#203A43',
					'light': '#2C5364',
					'surface': '#14232C',
					'accent': '#396C82',
					'border': 'rgba(44, 83, 100, 0.35)',
					'glow': 'rgba(44, 83, 100, 0.5)',
				},
				// Remapped MoStar Brand Colors to Unified Luxury Bands (No Multi-Color Mixing)
				mostar: {
					'dark': '#0F2027',
					'blue': '#141E30',
					'light-blue': '#35577D',
					'cyan': '#2C5364',
					'purple': '#203A43',
					'magenta': '#243B55',
					'pink': '#35577D',
					'green': '#2C5364',
					'yellow': '#456F9E',
				},
				// Unified Sovereign Neon Tones
				neon: {
					'blue': '#35577D',
					'cyan': '#2C5364',
					'purple': '#203A43',
					'magenta': '#243B55',
					'green': '#396C82',
				},
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			fontFamily: {
				'display': ['"Rajdhani"', 'sans-serif'],
				'body': ['"Inter"', 'sans-serif'],
				'mono': ['"JetBrains Mono"', 'monospace'],
			},
			boxShadow: {
				'luxury-mirage': '0 8px 32px 0 rgba(20, 30, 48, 0.65), 0 0 1px 1px rgba(53, 87, 125, 0.3)',
				'luxury-onyx': '0 8px 32px 0 rgba(15, 32, 39, 0.65), 0 0 1px 1px rgba(44, 83, 100, 0.3)',
				'luxury-card': '0 12px 40px -4px rgba(15, 32, 39, 0.8), 0 0 0 1px rgba(53, 87, 125, 0.25)',
				'neon-blue': '0 0 12px rgba(53, 87, 125, 0.4), 0 0 24px rgba(20, 30, 48, 0.5)',
				'neon-cyan': '0 0 12px rgba(44, 83, 100, 0.4), 0 0 24px rgba(15, 32, 39, 0.5)',
				'neon-purple': '0 0 10px rgba(32, 58, 67, 0.4)',
				'neon-magenta': '0 0 10px rgba(53, 87, 125, 0.4)',
				'neon-green': '0 0 10px rgba(44, 83, 100, 0.4)',
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' },
				},
				'pulse-glow': {
					'0%, 100%': { 
						opacity: '1',
						filter: 'brightness(1)',
					},
					'50%': { 
						opacity: '0.8',
						filter: 'brightness(1.2)',
					},
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-10px)' },
				},
				'rotate-slow': {
					'0%': { transform: 'rotate(0deg)' },
					'100%': { transform: 'rotate(360deg)' },
				},
				'data-flow': {
					'0%': { transform: 'translateY(0)' },
					'100%': { transform: 'translateY(-100%)' },
				},
				'blob': {
					'0%': { transform: 'translate(0px, 0px) scale(1)' },
					'33%': { transform: 'translate(30px, -50px) scale(1.1)' },
					'66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
					'100%': { transform: 'translate(0px, 0px) scale(1)' },
				},
				'scan-line': {
					'0%': { transform: 'translateY(0)' },
					'100%': { transform: 'translateY(100vh)' },
				},
				'fade-in': {
					'0%': { opacity: '0' },
					'100%': { opacity: '1' },
				},
				'fade-in-up': {
					'0%': { 
						opacity: '0',
						transform: 'translateY(20px)'
					},
					'100%': { 
						opacity: '1',
						transform: 'translateY(0)'
					},
				},
				'fade-up': {
					'0%': { 
						opacity: '0',
						transform: 'translateY(24px)'
					},
					'100%': { 
						opacity: '1',
						transform: 'translateY(0)'
					},
				},
				'fade-down': {
					'0%': { 
						opacity: '0',
						transform: 'translateY(-20px)'
					},
					'100%': { 
						opacity: '1',
						transform: 'translateY(0)'
					},
				},
				'scale-fade': {
					'0%': { 
						opacity: '0',
						transform: 'scale(0.92) translateY(-10px)'
					},
					'100%': { 
						opacity: '1',
						transform: 'scale(1) translateY(0)'
					},
				},
				'blur-fade': {
					'0%': { 
						opacity: '0',
						filter: 'blur(8px)',
						transform: 'translateY(16px)'
					},
					'100%': { 
						opacity: '1',
						filter: 'blur(0)',
						transform: 'translateY(0)'
					},
				},
				'glitch': {
					'0%': { transform: 'translate(0)' },
					'20%': { transform: 'translate(-5px, 5px)' },
					'40%': { transform: 'translate(-5px, -5px)' },
					'60%': { transform: 'translate(5px, 5px)' },
					'80%': { transform: 'translate(5px, -5px)' },
					'100%': { transform: 'translate(0)' },
				},
				'text-gradient': {
					'0%': { 'background-position': '0% 50%' },
					'100%': { 'background-position': '100% 50%' },
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
				'float': 'float 6s ease-in-out infinite',
				'rotate-slow': 'rotate-slow 20s linear infinite',
				'data-flow': 'data-flow 10s linear infinite',
				'blob': 'blob 7s infinite',
				'scan-line': 'scan-line 6s linear infinite',
				'fade-in': 'fade-in 0.6s ease-in-out',
				'fade-in-up': 'fade-in-up 0.8s ease-out',
				'fade-up': 'fade-up 0.75s cubic-bezier(0.16, 1, 0.3, 1) both',
				'fade-down': 'fade-down 0.75s cubic-bezier(0.16, 1, 0.3, 1) both',
				'scale-fade': 'scale-fade 0.8s cubic-bezier(0.16, 1, 0.3, 1) both',
				'blur-fade': 'blur-fade 0.85s cubic-bezier(0.16, 1, 0.3, 1) both',
				'glitch': 'glitch 0.8s ease-in-out',
				'text-gradient': 'text-gradient 8s ease infinite',
			},
			backgroundImage: {
				'grid-pattern': 'radial-gradient(circle, rgba(53, 87, 125, 0.15) 1px, transparent 1px)',
				'cyber-grid': 'linear-gradient(rgba(53, 87, 125, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(53, 87, 125, 0.08) 1px, transparent 1px)',
				'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
				'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
				'neon-glow': 'linear-gradient(180deg, rgba(53, 87, 125, 0) 0%, rgba(53, 87, 125, 0.12) 100%)',
				'navy-mirage': 'linear-gradient(135deg, #141E30 0%, #35577D 100%)',
				'royal-onyx': 'linear-gradient(135deg, #0F2027 0%, #203A43 50%, #2C5364 100%)',
				'mirage-onyx': 'linear-gradient(135deg, #141E30 0%, #203A43 50%, #2C5364 100%)',
				'luxury-card': 'linear-gradient(145deg, rgba(20, 30, 48, 0.9) 0%, rgba(15, 32, 39, 0.95) 100%)',
				'luxury-pill': 'linear-gradient(90deg, #141E30 0%, #35577D 50%, #141E30 100%)',
				// Remap legacy multi-color gradients to unified luxury bands
				'blue-magenta-gradient': 'linear-gradient(90deg, #35577D, #2C5364)',
				'cyan-green-gradient': 'linear-gradient(90deg, #2C5364, #35577D)',
				'purple-magenta-gradient': 'linear-gradient(90deg, #141E30, #2C5364)',
				'blue-green-gradient': 'linear-gradient(90deg, #0F2027, #35577D)',
			},
		}
	},
	plugins: [
		require("tailwindcss-animate"),
		function({ addUtilities }) {
			const newUtilities = {
				'.text-glow': {
					'text-shadow': '0 0 10px var(--tw-text-opacity)',
				},
				'.text-glow-blue': {
					'text-shadow': '0 0 10px rgba(51, 161, 255, 0.7)',
				},
				'.text-glow-cyan': {
					'text-shadow': '0 0 10px rgba(0, 255, 255, 0.7)',
				},
				'.text-glow-green': {
					'text-shadow': '0 0 10px rgba(0, 255, 157, 0.7)',
				},
				'.text-gradient': {
					'background-clip': 'text',
					'-webkit-background-clip': 'text',
					'color': 'transparent',
					'background-size': '300% 300%',
					'animation': 'text-gradient 8s ease infinite',
				},
				'.glassmorphism': {
					'background': 'rgba(10, 14, 23, 0.6)',
					'backdrop-filter': 'blur(12px)',
					'border': '1px solid rgba(255, 255, 255, 0.1)',
				},
				'.clip-path-slant': {
					'clip-path': 'polygon(0 0, 100% 0, 100% 85%, 0 100%)',
				},
			};
			addUtilities(newUtilities);
		},
	],
} satisfies Config;
