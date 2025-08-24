/** @type {import('tailwindcss').Config} */
export default {
content: [
'./index.html',
'./src/**/*.{js,jsx,ts,tsx}',
],
theme: {
extend: {
colors: {
base: '#080B14', // near-black
ink: '#0B1020', // deep navy
primary: '#2563EB', // blue-600
accent: '#60A5FA', // blue-400
},
boxShadow: {
glow: '0 0 25px rgba(37,99,235,0.35)',
},
backgroundImage: {
'hero-grid':
'radial-gradient(1000px 600px at 90% -10%, rgba(96,165,250,0.12), transparent), radial-gradient(800px 500px at 0% 110%, rgba(37,99,235,0.12), transparent)'
}
},
},
plugins: [],
};