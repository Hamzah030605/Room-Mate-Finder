import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	darkMode: 'class',
	theme: {
		extend: {
			fontFamily: {
				sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
			},
			animation: {
				'fade-in': 'fadeIn 0.8s ease-out',
				'slide-up': 'slideUp 0.6s ease-out',
				'slide-down': 'slideDown 0.6s ease-out',
				'scale-in': 'scaleIn 0.5s ease-out',
				'bounce-gentle': 'bounceGentle 2s infinite',
				'gradient-x': 'gradientX 15s ease infinite',
				'gradient-y': 'gradientY 15s ease infinite',
				'gradient-xy': 'gradientXY 15s ease infinite',
				'float': 'float 6s ease-in-out infinite',
				'glow': 'glow 2s ease-in-out infinite alternate',
				'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
				'shimmer': 'shimmer 2s linear infinite',
			},
			keyframes: {
				fadeIn: {
					'0%': { opacity: '0', transform: 'translateY(20px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
				slideUp: {
					'0%': { opacity: '0', transform: 'translateY(30px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
				slideDown: {
					'0%': { opacity: '0', transform: 'translateY(-30px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
				scaleIn: {
					'0%': { opacity: '0', transform: 'scale(0.95)' },
					'100%': { opacity: '1', transform: 'scale(1)' },
				},
				bounceGentle: {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-5px)' },
				},
				gradientX: {
					'0%, 100%': { backgroundPosition: '0% 50%' },
					'50%': { backgroundPosition: '100% 50%' },
				},
				gradientY: {
					'0%, 100%': { backgroundPosition: '50% 0%' },
					'50%': { backgroundPosition: '50% 100%' },
				},
				gradientXY: {
					'0%, 100%': { backgroundPosition: '0% 0%' },
					'25%': { backgroundPosition: '100% 0%' },
					'50%': { backgroundPosition: '100% 100%' },
					'75%': { backgroundPosition: '0% 100%' },
				},
				float: {
					'0%, 100%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(-15px)' },
				},
				glow: {
					'0%': { boxShadow: '0 0 20px rgba(147, 51, 234, 0.5)' },
					'100%': { boxShadow: '0 0 30px rgba(147, 51, 234, 0.8)' },
				},
				pulseGlow: {
					'0%, 100%': { opacity: '1', transform: 'scale(1)' },
					'50%': { opacity: '0.8', transform: 'scale(1.05)' },
				},
				shimmer: {
					'0%': { transform: 'translateX(-100%)' },
					'100%': { transform: 'translateX(100%)' },
				},
			},
			backgroundImage: {
				'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
				'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
				'gradient-mesh': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
				'gradient-rainbow': 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #4facfe 100%)',
			},
			boxShadow: {
				'modern': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
				'modern-lg': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
				'modern-xl': '0 35px 60px -12px rgba(0, 0, 0, 0.3)',
				'modern-2xl': '0 45px 80px -15px rgba(0, 0, 0, 0.35)',
				'glow': '0 0 50px rgba(147, 51, 234, 0.3)',
				'glow-lg': '0 0 80px rgba(147, 51, 234, 0.4)',
				'inner-glow': 'inset 0 2px 10px 0 rgba(147, 51, 234, 0.1)',
			},
			backdropBlur: {
				'xs': '2px',
			},
			colors: {
				purple: {
					25: '#fefbff',
					950: '#1a0b2e',
				},
				pink: {
					25: '#fef7f7',
					950: '#2d0a0f',
				},
				blue: {
					25: '#f7f9ff',
					950: '#0a1628',
				}
			},
			spacing: {
				'18': '4.5rem',
				'88': '22rem',
			}
		},
	},
	plugins: [
		daisyui,
		function({ addUtilities }) {
			const newUtilities = {
				'.glass-ultra': {
					background: 'rgba(255, 255, 255, 0.1)',
					backdropFilter: 'blur(20px)',
					border: '1px solid rgba(255, 255, 255, 0.2)',
				},
				'.glass-card': {
					background: 'rgba(255, 255, 255, 0.7)',
					backdropFilter: 'blur(15px)',
					border: '1px solid rgba(255, 255, 255, 0.3)',
				},
				'.text-stroke': {
					'-webkit-text-stroke': '1px rgba(0, 0, 0, 0.1)',
				},
				'.backdrop-saturate': {
					backdropFilter: 'saturate(1.5)',
				}
			}
			addUtilities(newUtilities)
		}
	],
	daisyui: {
		themes: [],
		darkTheme: false,
		base: false,
	},
};
