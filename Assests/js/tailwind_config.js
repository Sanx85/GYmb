tailwind.config = {
    theme: {
        extend: {
            colors: {
                'app-purple': '#4F46E5',
                'app-orange': '#F97316',
                'primary-dark': '#1F2937',
                'soft-gray': '#F3F4F6',
                'gradient-start': '#F97316',
                'gradient-end': '#EF4444',
                // Added custom-purple used in index.html for consistency
                'custom-purple': '#4F46E5', 
            },
            spacing: {
                '128': '32rem',
                '144': '36rem',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        }
    }
}