# Fashion Store

A modern e-commerce web application built with **React**, **Vite**, **React Router**, and the **Context API**.

## Features

- **Home Page:** Brand showcase, category highlights (Women, Kids, Men), and seasonal sale banner.
- **Shop & Sale Catalog:** Browse products fetched from the API with URL-based category filtering (`?category=`), sale view (`?sale=true`), keyword search (`?search=`), and sidebar category checkboxes.
- **Product Details:** Dedicated view for each product with size selection (`S`, `M`, `L`, `XL`), quantity selector, and Add to Cart action.
- **Shopping Cart:** Centralized state management with `CartContext` and `localStorage` persistence. Supports quantity adjustments, item removal by product ID and size, and live subtotal calculation.
- **Checkout Flow:** Shipping and payment form that submits orders to the `/carts` endpoint and clears the cart upon completion.
- **About & Contact:** Brand overview, team section, and expandable contact information.
- **Theme Toggle:** Built-in Day / Night mode switcher in the header persisted in `localStorage`.
- **Reliable Offline Assets:** Centralized image handling in `src/utils/productImages.js` using local bundled images to prevent broken assets and rendering loops.

## Tech Stack

- **Frontend:** React 19, Vite
- **Routing:** React Router DOM
- **State Management:** React Context API (`CartContext`)
- **Styling:** Modular CSS per component/page
- **Storage:** `localStorage` (cart & theme), `sessionStorage` (user)

## Project Structure

```text
fashion-store/
├── public/
├── src/
│   ├── api/
│   │   └── apiClient.js
│   ├── context/
│   │   └── CartContext.jsx
│   ├── css/
│   ├── images/
│   ├── jsx/
│   │   ├── AboutUs.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Header.jsx
│   │   ├── Home.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Shop.jsx
│   │   └── Team.jsx
│   ├── utils/
│   │   └── productImages.js
│   ├── App.jsx
│   └── Main.jsx
├── index.html
├── package.json
└── README.md
```

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/zelimir-frontend/fashion-store.git
cd fashion-store
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=https://api.advanziaeducation.com
VITE_API_KEY=your_api_key_here
```

4. Run the development server:

```bash
npm run dev
```

5. Build for production:

```bash
npm run build
```

## Security Notes

- Never commit `.env` files or API keys to version control.
- Ensure `node_modules`, `dist`, and `.env` are listed in `.gitignore`.
