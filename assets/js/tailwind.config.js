/* Tailwind CSS CDN configuration — loaded after the Tailwind CDN script */
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'system-ui', 'sans-serif'],
            display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
          },
          colors: {
            brand: {
              50: '#EEF2FF',
              100: '#E0E7FF',
              200: '#C7D2FE',
              300: '#A5B4FC',
              400: '#818CF8',
              500: '#6366F1',
              600: '#4F46E5',
              700: '#4338CA',
              800: '#3730A3',
              900: '#312E81',
            },
            accent: {
              400: '#FBBF24',
              500: '#F59E0B',
              600: '#D97706',
            },
            canvas: '#F4F6FB',
          },
          boxShadow: {
            card: '0 1px 3px 0 rgba(15, 23, 42, 0.04), 0 1px 2px -1px rgba(15, 23, 42, 0.03)',
            'card-hover': '0 10px 25px -5px rgba(79, 70, 229, 0.08), 0 4px 10px -4px rgba(15, 23, 42, 0.04)',
            dropdown: '0 12px 32px -4px rgba(15, 23, 42, 0.12), 0 4px 12px -2px rgba(15, 23, 42, 0.06)',
          },
        },
      },
    };
