/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // === PRIMARY COLORS - Sistema de Auth ===
        primary: {
          DEFAULT: '#415dfc',
          hover: '#2440db',
          light: 'rgba(65, 93, 252, 0.08)',
          focus: 'rgba(65, 93, 252, 0.12)',
        },
        
        // === STATE COLORS ===
        success: '#10b981',
        error: '#ef4444',
        'error-bg': '#ffebee',
        warning: '#f59e0b',
        info: '#3b82f6',
        
        // === TEXT COLORS ===
        text: {
          primary: '#1a1f36',
          secondary: '#5f6368',
          tertiary: '#9ca3af',
          dark: '#202124',
          title: '#1a1f36',
          link: '#1a73e8',
          'link-hover': '#1557b0',
        },
        
        // === BACKGROUND COLORS ===
        bg: {
          white: '#ffffff',
          disabled: '#f5f5f5',
          secondary: '#f8fafc',
          tertiary: 'rgba(255, 255, 255, 0.98)',
          box: 'linear-gradient(145deg, rgba(255, 255, 255, 0.99), rgba(255, 255, 255, 0.96))',
          overlay: 'linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05))',
          accent: 'linear-gradient(90deg, #415dfc, #2440db)',
        },
        
        // === BORDER COLORS ===
        border: {
          primary: '#dadce0',
          secondary: '#e5e7eb',
          focus: '#415dfc',
          error: '#d32f2f',
        },
        
        // === LEGACY GREEN BRAND ===
        greenbrand: {
          50: '#f3fdf7',
          100: '#e6fbef',
          200: '#c7f6d6',
          300: '#95e9b0',
          400: '#5fd07f',
          500: '#2bbf57',
          600: '#229a46',
          700: '#1b7a36',
          800: '#155f2b',
          900: '#10b981',
        }
      },
      
      fontFamily: {
        'app': ['Poppins', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        'sans': ['Poppins', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      
      fontSize: {
        'app-xs': '0.75rem',
        'app-sm': '0.875rem',
        'app-base': '1rem',
        'app-lg': '1.125rem',
        'app-xl': '1.25rem',
        'app-2xl': '1.5rem',
        'app-3xl': '1.875rem',
        'app-4xl': '2.25rem',
      },
      
      fontWeight: {
        'app-normal': '400',
        'app-medium': '500',
        'app-semibold': '501',
        'app-bold': '600',
        'app-extrabold': '700',
      },
      
      lineHeight: {
        'app-tight': '1.25',
        'app-base': '1.5',
        'app-relaxed': '1.75',
      },
      
      letterSpacing: {
        'app-tight': '-0.5px',
        'app-base': '-0.3px',
        'app-wide': '0.01em',
      },
      
      spacing: {
        'app-xs': '0.25rem',
        'app-sm': '0.5rem',
        'app-md': '1rem',
        'app-lg': '1.5rem',
        'app-xl': '2rem',
        'app-2xl': '3rem',
        'app-3xl': '4rem',
      },
      
      borderRadius: {
        'app-sm': '8px',
        'app-md': '12px',
        'app-lg': '16px',
        'app-xl': '20px',
        'app-2xl': '24px',
        'app-3xl': '30px',
      },
      
      borderWidth: {
        'app-thin': '1px',
        'app-base': '1.5px',
        'app-thick': '2px',
      },
      
      boxShadow: {
        'app-sm': '0 2px 4px rgba(0, 0, 0, 0.05)',
        'app-base': '0 4px 8px rgba(65, 93, 252, 0.08)',
        'app-md': '0 4px 8px rgba(0, 0, 0, 0.08)',
        'app-lg': '0 8px 20px rgba(121, 114, 255, 0.36)',
        'app-xl': '0 20px 40px rgba(0, 0, 0, 0.15)',
        'app-card': '0 16px 40px rgba(0, 0, 0, 0.12), 0 8px 16px rgba(0, 0, 0, 0.06)',
        'app-inset': 'inset 0 0 0 1px rgba(255, 255, 255, 0.95)',
        'app-border': '0 0 0 1px rgba(255, 255, 255, 0.7)',
        'app-focus': '0 0 0 3px rgba(65, 93, 252, 0.15)',
      },
      
      backdropBlur: {
        'app-sm': '12px',
        'app-base': '12px',
        'app-md': '16px',
        'app-lg': '24px',
      },
      
      transitionDuration: {
        'app-fast': '0.15s',
        'app-base': '0.2s',
        'app-slow': '0.3s',
        'app-slower': '0.6s',
      },
      
      transitionTimingFunction: {
        'app-ease-out': 'cubic-bezier(0.33, 1, 0.68, 1)',
        'app-ease-in': 'cubic-bezier(0.32, 0, 0.67, 0)',
        'app-ease-in-out': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      
      zIndex: {
        'app-base': '1',
        'app-overlay': '2',
        'app-modal': '10',
        'app-tooltip': '20',
        'app-header': '10',
        'app-dropdown': '100',
        'app-skiplink': '1700',
      },
      
      animation: {
        'app-card-entrance': 'appCardEntrance 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
        'app-fade-in': 'appFadeIn 0.2s ease',
        'app-slide-up': 'appSlideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      },
      
      // === LANDING PAGE UTILITIES ===
      backgroundImage: {
        'parque-san-emigdio': "url('./assets/images/Parque_San_Emigdio.jpg')",
        'no-bg': 'none',
      },
      
      // === BLUR CONTROL UTILITIES ===
      backdropBlur: {
        ...require('tailwindcss/defaultTheme').backdropBlur,
        'app-sm': '12px',
        'app-base': '12px',
        'app-md': '16px',
        'app-lg': '24px',
        'none': '0px',
      },
      
      keyframes: {
        appCardEntrance: {
          'from': { 
            transform: 'translateY(12px) scale(0.995)',
            opacity: '0',
          },
          'to': { 
            transform: 'translateY(0) scale(1)',
            opacity: '1',
          },
        },
        appFadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        appSlideUp: {
          'from': { 
            transform: 'translateY(20px)',
            opacity: '0',
          },
          'to': { 
            transform: 'translateY(0)',
            opacity: '1',
          },
        },
      },
    },
  },
  plugins: [],
}