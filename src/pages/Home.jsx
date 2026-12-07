import { Link } from "react-router";

export default function Home() {
  return (
    <>
      <h1>Welcome! Click the link below to shop and go to cart</h1>
      <Link to="shop">Click here to shop</Link>
      <Link to="cart">Click here to go to cart</Link>
    </>
  );
}
