/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Custom breakpoints for responsive design
      screens: {
        'xs': '360px',    // 360p - Small mobile devices
        'sm': '480px',    // 480p - Large mobile devices  
        'md': '720px',    // 720p - Tablets
        'lg': '1080px',   // 1080p - Small desktops
        'xl': '1440px',   // 1440p - Large desktops
        '2xl': '1920px',  // 1920p - Ultra-wide screens
      },
      // Responsive spacing scale
      spacing: {
        '18': '4.5rem',   // 72px
        '88': '22rem',    // 352px
        '128': '32rem',   // 512px
        '144': '36rem',   // 576px
      },
      // Responsive typography
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],      // 12px
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],  // 14px
        'base': ['1rem', { lineHeight: '1.5rem' }],     // 16px
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],  // 18px
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],   // 20px
        '2xl': ['1.5rem', { lineHeight: '2rem' }],      // 24px
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }], // 30px
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],   // 36px
        '5xl': ['3rem', { lineHeight: '1' }],            // 48px
        '6xl': ['3.75rem', { lineHeight: '1' }],         // 60px
        '7xl': ['4.5rem', { lineHeight: '1' }],          // 72px
        '8xl': ['6rem', { lineHeight: '1' }],            // 96px
        '9xl': ['8rem', { lineHeight: '1' }],            // 128px
      },
      // Responsive container max-widths
      maxWidth: {
        'xs': '20rem',    // 320px
        'sm': '24rem',    // 384px
        'md': '28rem',    // 448px
        'lg': '32rem',    // 512px
        'xl': '36rem',    // 576px
        '2xl': '42rem',   // 672px
        '3xl': '48rem',   // 768px
        '4xl': '56rem',   // 896px
        '5xl': '64rem',   // 1024px
        '6xl': '72rem',   // 1152px
        '7xl': '80rem',   // 1280px
        '8xl': '88rem',   // 1408px
        '9xl': '96rem',   // 1536px
      },
      // Responsive grid columns
      gridTemplateColumns: {
        'xs-1': 'repeat(1, minmax(0, 1fr))',      // 1 column for 360p
        'sm-2': 'repeat(2, minmax(0, 1fr))',      // 2 columns for 480p
        'md-3': 'repeat(3, minmax(0, 1fr))',      // 3 columns for 720p
        'lg-4': 'repeat(4, minmax(0, 1fr))',      // 4 columns for 1080p
        'xl-5': 'repeat(5, minmax(0, 1fr))',      // 5 columns for 1440p
        '2xl-6': 'repeat(6, minmax(0, 1fr))',     // 6 columns for 1920p
      },
      // Responsive padding and margins
      padding: {
        'xs': '0.5rem',   // 8px
        'sm': '1rem',     // 16px
        'md': '1.5rem',   // 24px
        'lg': '2rem',     // 32px
        'xl': '3rem',     // 48px
        '2xl': '4rem',    // 64px
        '3xl': '6rem',    // 96px
        '4xl': '8rem',    // 128px
      },
      margin: {
        'xs': '0.5rem',   // 8px
        'sm': '1rem',     // 16px
        'md': '1.5rem',   // 24px
        'lg': '2rem',     // 32px
        'xl': '3rem',     // 48px
        '2xl': '4rem',    // 64px
        '3xl': '6rem',    // 96px
        '4xl': '8rem',    // 128px
      },
      // Responsive heights
      height: {
        'xs': '4rem',     // 64px
        'sm': '5rem',     // 80px
        'md': '6rem',     // 96px
        'lg': '7rem',     // 112px
        'xl': '8rem',     // 128px
        '2xl': '10rem',   // 160px
        '3xl': '12rem',   // 192px
        '4xl': '16rem',   // 256px
        '5xl': '20rem',   // 320px
        '6xl': '24rem',   // 384px
      },
      // Responsive widths
      width: {
        'xs': '4rem',     // 64px
        'sm': '5rem',     // 80px
        'md': '6rem',     // 96px
        'lg': '7rem',     // 112px
        'xl': '8rem',     // 128px
        '2xl': '10rem',   // 160px
        '3xl': '12rem',   // 192px
        '4xl': '16rem',   // 256px
        '5xl': '20rem',   // 320px
        '6xl': '24rem',   // 384px
      },
      // Responsive border radius
      borderRadius: {
        'xs': '0.25rem',  // 4px
        'sm': '0.375rem', // 6px
        'md': '0.5rem',   // 8px
        'lg': '0.75rem',  // 12px
        'xl': '1rem',     // 16px
        '2xl': '1.5rem',  // 24px
        '3xl': '2rem',    // 32px
      },
      // Responsive shadows
      boxShadow: {
        'xs': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'sm': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      },
      // Responsive z-index
      zIndex: {
        'xs': '10',
        'sm': '20',
        'md': '30',
        'lg': '40',
        'xl': '50',
        '2xl': '60',
        '3xl': '70',
        '4xl': '80',
        '5xl': '90',
        '6xl': '100',
      },
      // Responsive transitions
      transitionDuration: {
        'xs': '75ms',
        'sm': '150ms',
        'md': '300ms',
        'lg': '500ms',
        'xl': '700ms',
        '2xl': '1000ms',
      },
      // Responsive animation delays
      animationDelay: {
        'xs': '0ms',
        'sm': '100ms',
        'md': '200ms',
        'lg': '300ms',
        'xl': '400ms',
        '2xl': '500ms',
      },
    },
  },
  plugins: [],
}
