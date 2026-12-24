
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: { sans: ['Inter', 'sans-serif'] },
          colors: {
            brand: {
              bg: '#F4F7FC',
              primary: '#2878E5',
              hover: '#1D64C8',
              soft: '#EBF3FE',
              dark: '#0F172A'
            }
          },
          boxShadow: {
            soft: '0 10px 25px -5px rgba(40, 120, 229, 0.08), 0 4px 10px -2px rgba(15, 23, 42, 0.04)',
            softLg: '0 20px 35px -10px rgba(40, 120, 229, 0.14), 0 8px 16px -4px rgba(15, 23, 42, 0.06)'
          }
        }
      }
    };
  