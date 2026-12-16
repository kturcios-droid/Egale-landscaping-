export default function ServiceCard({ name, price, description }) {
  return (
    <article className="card">
      <h3>{name}</h3>
      <p>{description}</p>
      <p className="price">
        <strong>{price}</strong>
      </p>
    </article>
  );
}
