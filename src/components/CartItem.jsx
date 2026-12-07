import { useState } from "react";
import styles from "../styles/CartItem.module.css";

function CustomImput({ quantity }) {
  const [value, setValue] = useState(quantity);
  return (
    <input
      type="number"
      value={value}
      onChange={(event) => setValue(event.target.value)}
    />
  );
}

export default function CartItem({
  title,
  price,
  quantity,
  removeHandler,
  id,
  image,
}) {
  return (
    <div className={styles.item}>
      <div></div>
      <img src={image} className={styles.image} />
      <h3>{title}</h3>
      <p>{price}</p>
      <CustomImput quantity={quantity} />
      <button onClick={removeHandler} data-id={id}>
        Remove
      </button>
    </div>
  );
}
