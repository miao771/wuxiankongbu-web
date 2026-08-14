/** @type {import('tailwindcss').Config} */
/* ============================================================
   Tailwind 主题 —— 全量消费 src/styles/tokens.css（视觉总监真相源）
   ------------------------------------------------------------
   接线派单：NEEDS_ART A-TK-CONV（色）/ A-UI-CONS（圆角·间距·字距）
             / A-NEUTRAL-CONV（中性边·遮罩）
   规则：本文件不得出现裸 hex / 裸 rgba 功能色，一律 var(--*)。
   色值走 `rgb(var(--rgb-X) / <alpha-value>)`，使 bg-ember/40 这类
   透明度语法继续可用且与 tokens.css 同源。
   ============================================================ */
const c = (name) => `rgb(var(--rgb-${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      colors: {
        // 基底：由深到浅
        void: c('void'),
        ash: c('ash'),
        coal: c('coal'),
        steel: c('steel'),
        // 锈蚀金属
        rust: c('rust'),
        rustlit: c('rustlit'),
        // 血色系
        blooddeep: c('blooddeep'),
        blood: c('blood'),
        ember: c('ember'),
        emberlit: c('emberlit'),
        // 主神神性紫
        psi: c('psi'),
        psilit: c('psilit'),
        // 功能色
        gold: c('gold'),
        goldlit: c('goldlit'),
        jade: c('jade'),
        frost: c('frost'),
        // 数字荒漠绿（主神终端 / 数字雨 / 系统播报）
        neon: c('neon'),
        mint: c('mint'),
        // 文字
        bone: c('bone'),
        dust: c('dust'),

        /* —— 中性边 / 分隔（A-NEUTRAL-CONV）：替代 border-white/* · ring-white/* ——
           登记在 colors 而非 borderColor，使 border- / ring- / stroke- / divide-
           全族工具一并可用（gradientColorStops 亦同源）。 */
        faint: 'var(--border-faint)',
        soft: 'var(--border-soft)',

        /* —— 遮罩 / scrim（A-NEUTRAL-CONV）：替代 bg-black/* —— */
        scrim: {
          DEFAULT: 'var(--scrim)',
          dock: 'var(--scrim-dock)',
          panel: 'var(--scrim-panel)',
          strong: 'var(--scrim-strong)'
        },
        /* —— 指示点 off 态：替代 bg-white/10 —— */
        indicator: { off: 'var(--indicator-off)' }
      },
      /* —— 圆角四级规范（A-UI-CONS）—— */
      borderRadius: {
        panel: 'var(--radius-panel)',
        card: 'var(--radius-card)',
        btn: 'var(--radius-btn)',
        avatar: 'var(--radius-avatar)'
      },
      /* —— 间距刻度（A-UI-CONS）—— */
      spacing: {
        panel: 'var(--space-panel)',
        card: 'var(--space-card)',
        'card-sm': 'var(--space-card-sm)',
        'panel-m': 'var(--space-panel-m)',
        'card-m': 'var(--space-card-m)',
        touch: 'var(--touch-min)'
      },
      minWidth: { touch: 'var(--touch-min)' },
      minHeight: { touch: 'var(--touch-min)', 'hud-bar': 'var(--hud-collapsed-h)' },
      height: { 'hud-bar': 'var(--hud-collapsed-h)' },
      width: { drawer: 'var(--drawer-w)' },
      /* —— 字距（A-UI-CONS）—— */
      letterSpacing: {
        wide: 'var(--tracking-wide)'
      },
      fontFamily: {
        display: 'var(--font-display)',
        body: 'var(--font-body)',
        serif: ['Georgia', 'serif']
      },
      fontSize: {
        'base-m': 'var(--fs-base-m)',
        'dialogue-m': 'var(--fs-dialogue-m)'
      },
      transitionDuration: {
        fade: 'var(--hud-fade-ms)'
      },
      boxShadow: {
        panel:
          'inset 0 1px 0 rgb(var(--rgb-bone) / 0.05), 0 12px 32px -12px rgb(var(--rgb-void) / 0.9)',
        ember:
          '0 0 0 1px rgb(var(--rgb-ember) / 0.4), 0 0 24px -4px rgb(var(--rgb-ember) / 0.55)',
        psi: '0 0 0 1px rgb(var(--rgb-psi) / 0.4), 0 0 28px -4px rgb(var(--rgb-psi) / 0.6)',
        blood:
          '0 0 0 1px rgb(var(--rgb-blood) / 0.5), 0 0 30px -6px rgb(var(--rgb-blood) / 0.75)',
        gold: '0 0 0 1px rgb(var(--rgb-gold) / 0.4), 0 0 22px -6px rgb(var(--rgb-gold) / 0.6)'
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
          '0%,100%': { boxShadow: '0 0 0 0 rgb(var(--rgb-blood) / 0)' },
          '50%': { boxShadow: '0 0 22px 2px rgb(var(--rgb-blood) / 0.6)' }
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
