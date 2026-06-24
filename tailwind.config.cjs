module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './public/**/*.html'
  ],
  theme: {
    extend: {},
  },
  safelist: [
    // explicit classes used in the navbar/layout to ensure generation
    'fixed', 'top-0', 'left-0', 'right-0', 'z-50', 'border-b', 'border-white/10', 'bg-black/30', 'backdrop-blur-xl',
    'mx-auto', 'max-w-7xl', 'px-6', 'flex', 'h-20', 'items-center', 'justify-between',
    'text-2xl', 'font-bold', 'tracking-wide', 'gradient-text',
    'hidden', 'md:flex', 'gap-8', 'text-sm', 'text-gray-300', 'transition', 'hover:text-white',
    'md:hidden', 'border-t', 'bg-black/90', 'flex-col', 'p-6', 'gap-6', 'text-lg',
    'min-h-screen', 'bg-black', 'text-white', 'items-center', 'justify-center', 'text-7xl', 'text-blue-500'
  ],
  plugins: [],
};
