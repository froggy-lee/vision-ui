/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // 'sans' là font mặc định của Tailwind, ghi đè ở đây sẽ đổi toàn bộ dự án
        sans: ['"Be Vietnam Pro"', "sans-serif"],
        heading: ['"Montserrat"', "sans-serif"],
      },
      fontSize: {
        // Bạn có thể định nghĩa cỡ chữ tùy chỉnh
        base: ["16px", { lineHeight: "1.5" }], // Cỡ chữ mặc định
        huge: "5rem", // npx text-huge
      },
    },
  },
  plugins: [],
};
