import { Link, useOutletContext } from "react-router";
import CartItem from "../components/CartItem";
import styles from "../styles/Cart.module.css";

export default function Cart() {
  const { cart, setCart } = useOutletContext();
  function removeHandler(event) {
    let newCart = structuredClone(cart);
    const id = Number(event.target.dataset.id);
    newCart = newCart.filter((item) => {
      return item.id !== id;
    });
    setCart(newCart);
  }
  return (
    <>
      <h1>This is the shopping cart</h1>
      <Link to="/shop">Click here to continue shopping</Link>
      <Link to="/">Click here to return to Home page</Link>
      <div className={styles.container}>
        {cart.map((item) => (
          <CartItem
            key={item.id}
            title={item.title}
            price={item.price * item.quantity}
            quantity={item.quantity}
            removeHandler={removeHandler}
            id={item.id}
            image={item.image}
          />
        ))}
      </div>
    </>
  );
}
