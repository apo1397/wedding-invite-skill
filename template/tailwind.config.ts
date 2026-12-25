import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}'], // src/lib too: inviteData carries Tailwind class strings (story tints)
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        script: ['var(--font-script)', 'cursive'],
        names: ['var(--font-names)', 'cursive'],
      },
    },
  },
} satisfies Config;
