import ShoppingCard from "../components/ShoppingCard";
import hero from "../assets/hero.png";
import { Link, useOutletContext } from "react-router";
import { useEffect, useState } from "react";
import Cart from "./Cart";
import styles from "../styles/Shop.module.css";

export default function Shop() {
  const { cart, setCart } = useOutletContext();
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setItems(data));
  }, []);

  function handleAddToCart(event) {
    event.preventDefault();
    const form = event.target;
    const quantity = form.elements.quantity.value;
    const newCart = structuredClone(cart);
    const newItem = items.find((item) => item.id === Number(form.dataset.id));
    newItem.quantity = Number(quantity);
    let existing = newCart.find((item) => item.id === newItem.id);
    if (existing) {
      existing.quantity += Number(quantity);
    } else {
      newCart.push(newItem);
    }
    setCart(newCart);
    form.elements.quantity.value = 0;
  }

  let length = cart.reduce(
    (acummulator, item) => acummulator + item.quantity,
    0,
  );
  return (
    <>
      <h1>Shop your favorite chrismas items</h1>
      <Link to="/cart">
        Click here to go to cart{" "}
        <span>
          ({length} {length === 1 ? "item" : "items"})
        </span>
      </Link>
      <Link to="/">Click here to return to Home page</Link>
      <div className={styles.container}>
        {items.map((item) => {
          return (
            <ShoppingCard
              key={item.id}
              title={item.title}
              price={item.price}
              description={item.description}
              category={item.category}
              image={item.image}
              handle={handleAddToCart}
              id={item.id}
            />
          );
        })}
      </div>
    </>
  );
}
