 const products = [
  {
    id: 1,
    name: "Smartphone",
    price: 699,
    category: "Electronics",
    inStock: true,
    userId: 2,
  },
  {
    id: 2,
    name: "Laptop",
    price: 1200,
    category: "Electronics",
    inStock: true,
    userId: 5,
  },
  {
    id: 3,
    name: "Headphones",
    price: 199,
    category: "Electronics",
    inStock: false,
    userId: 1,
  },
  {
    id: 4,
    name: "Running Shoes",
    price: 89,
    category: "Footwear",
    inStock: true,
    userId: 3,
  },
  {
    id: 5,
    name: "Coffee Maker",
    price: 49,
    category: "Home Appliances",
    inStock: true,
    userId: 4,
  },
  {
    id: 6,
    name: "Backpack",
    price: 59,
    category: "Accessories",
    inStock: false,
    userId: 1,
  },
  {
    id: 7,
    name: "Gaming Mouse",
    price: 39,
    category: "Electronics",
    inStock: true,
    userId: 2,
  },
  {
    id: 8,
    name: "Desk Lamp",
    price: 25,
    category: "Home Decor",
    inStock: true,
    userId: 5,
  },
];

const Products = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 100);
  });

export default Products
