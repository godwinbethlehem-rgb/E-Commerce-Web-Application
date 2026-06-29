# Basic E-Commerce Web Application

A simple full-stack e-commerce web application created as a college assignment by **Godwin M S**.

The application uses React with Vite for the frontend and Node.js with Express for the backend. Products, cart data, and orders are handled with simple in-memory arrays, so no external database or authentication system is required.

## Features

- Display products in responsive cards
- Add products to cart
- Increase and decrease cart item quantity
- Remove products from cart
- Display subtotal and total item count
- Simple checkout flow
- Store orders in backend memory
- Responsive dark-themed interface
- Clean modern UI with blue accent color
- Beginner-friendly code comments

## Technologies Used

- React
- Vite
- JavaScript
- Node.js
- Express.js
- CORS
- HTML5
- CSS3

## Folder Structure

```text
E-Commerce-Web-Application/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── ProductList.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── CartItem.jsx
│   │   │   └── Footer.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── App.css
│   │   └── index.css
│   │
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── routes/
│       ├── products.js
│       └── orders.js
│
└── README.md
```

## Installation

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd frontend
npm install
```

## Running the Project

Start the backend:

```bash
cd backend
npm start
```

Backend URL:

```text
http://localhost:5000
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get a single product by id |
| POST | `/orders` | Place a new order |
| GET | `/orders` | Get all placed orders |

Products API:

```text
http://localhost:5000/products
```

Orders API:

```text
http://localhost:5000/orders
```

## Future Improvements

- Add product search and category filters
- Add product details page
- Save cart items in local storage
- Add order history page
- Add database support for products and orders
- Add secure payment gateway integration

## Author

**Godwin M S**
