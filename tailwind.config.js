/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      colors: {
        // 基底：由深到浅
        void: '#05040a',
        ash: '#0d0b10',
        coal: '#151119',
        steel: '#2b2f36',
        // 锈蚀金属
        rust: '#3a2a26',
        rustlit: '#6b4a3c',
        // 血色系
        blooddeep: '#4a0c0c',
        blood: '#8b1a1a',
        ember: '#c0392b',
        emberlit: '#e35d43',
        // 主神神性紫
        psi: '#7a5cd0',
        psilit: '#b79cf0',
        // 功能色
        gold: '#c9a227',
        goldlit: '#eccb63',
        jade: '#3fb98a',
        frost: '#5aa9d6',
        bone: '#e8e0e8'
      },
      fontFamily: {
        display: [
          'Noto Serif SC',
          'Source Han Serif SC',
          'Songti SC',
          'STSong',
          'SimSun',
          'Georgia',
          'serif'
        ],
        serif: ['Georgia', 'serif']
      },
      boxShadow: {
        panel: 'inset 0 1px 0 rgba(255,255,255,0.05), 0 12px 32px -12px rgba(0,0,0,0.9)',
        ember: '0 0 0 1px rgba(192,57,43,0.4), 0 0 24px -4px rgba(192,57,43,0.55)',
        psi: '0 0 0 1px rgba(122,92,208,0.4), 0 0 28px -4px rgba(122,92,208,0.6)',
        blood: '0 0 0 1px rgba(139,26,26,0.5), 0 0 30px -6px rgba(139,26,26,0.75)',
        gold: '0 0 0 1px rgba(201,162,39,0.4), 0 0 22px -6px rgba(201,162,39,0.6)'
      },
      backgroundImage: {
        'grain':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")"
      },
      keyframes: {
        riseIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' }
        },
        spinSlow: { '0%': { transform: 'rotate(0)' }, '100%': { transform: 'rotate(360deg)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        pulseGlow: {
          '0%,100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' }
        },
        dangerPulse: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(139,26,26,0.0)' },
          '50%': { boxShadow: '0 0 22px 2px rgba(139,26,26,0.6)' }
        }
      },
      animation: {
        riseIn: 'riseIn .45s cubic-bezier(.2,.7,.3,1) both',
        floaty: 'floaty 6s ease-in-out infinite',
        spinSlow: 'spinSlow 24s linear infinite',
        spinRev: 'spinSlow 36s linear infinite reverse',
        shimmer: 'shimmer 3.5s linear infinite',
        pulseGlow: 'pulseGlow 3.4s ease-in-out infinite',
        dangerPulse: 'dangerPulse 2.4s ease-in-out infinite'
      }
    }
  },
  plugins: []
}
