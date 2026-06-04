// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'
// import { useEffect } from 'react'

// function App() {
//   const [message, setMessage] = useState("");

//   useEffect(() => {
//     fetch("http://localhost:5000/api/test")
//       .then((res) => res.json())
//       .then((data) => {
//         setMessage(data.message);
//       })
//       .catch((err) => console.log(err));
//   }, []);

//   return (
//     <>
//       <h1>React Frontend</h1>
//       <h2>{message}</h2>

//     </>
//   )
// }

// export default App
import { useEffect, useState } from "react";
import { getProducts } from "./services/productService";

function App() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const response = await getProducts();
    setProducts(response.data);
  };

  return (
    <div>

      <h2>Products</h2>

      {products.map(product => (
        <div key={product._id}>
          <h4>{product.name}</h4>
          <p>{product.price}</p>
        </div>
      ))}

    </div>
  );
}

export default App;