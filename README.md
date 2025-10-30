Swiggy_clone
This is a Swiggy clone project built using React and Tailwind CSS. The project replicates key features of Swiggy, including restaurant listings, menu browsing, and cart functionality. It is intended as a learning project and demonstration of building a modern food delivery web app using React. #Features Responsive layout using Tailwind CSS Restaurant listing and menu browsing Add/remove items to the cart Dynamic rendering of items and prices Light animations and user-friendly U

Frontend: React (with hooks) Styling: Tailwind CSS State Management: React useState & useEffect API Integration: Fetching live data using a proxy server (to avoid CORS issues)

Due to CORS restrictions between your frontend and the live Swiggy API, a proxy API is. The proxy server fetches live data from the Swiggy API.Your frontend accesses the proxy instead of the direct API.

Challenges Faced CORS Issue: Direct requests to the Swiggy API are blocked due to same-origin policy. Dynamic Data Rendering: Accessing nested JSON keys and values from the live API required careful mapping.

Proxy Server Setup: Temporary proxy is used to fetch data securely and render it in React.

To Run this project for install this command 1.Install Dependencies npm install(This will install React package) 2.Set Up Tailwind CSS (if not already configured) npm install -D tailwindcss postcss autoprefixer npx tailwindcss init -p

3.Update tailwind.config.js:

{/** @type {import('tailwindcss').Config} / module.exports = { content: [ "./src/**/.{js,jsx,ts,tsx}", ], theme: { extend: {}, }, plugins: [], } }

4.src/index.css: @tailwind base; @tailwind components; @tailwind utilities;

Then Run the finsl project npx parcel src/index.html
