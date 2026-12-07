import styles from "../styles/ShoppingCard.module.css";

export default function ShoppingCard({
  title,
  price,
  description,
  category,
  image,
  handle,
  id,
}) {
  return (
    <div className={styles.card}>
      <img src={image} className={styles.image} />
      <h2>{title}</h2>
      <p>{price}</p>
      <p>{description}</p>
      <p>{category}</p>
      <form onSubmit={handle} data-id={id}>
        <input type="number" name="quantity" min={0} />
        <button>Add to cart</button>
      </form>
    </div>
  );
}
