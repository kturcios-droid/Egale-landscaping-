import ServiceCard from "./ServiceCard";
import services from "../../data/services.json";

export default function ServiceList({ limit }) {
  const items = limit ? services.slice(0, limit) : services;
  return (
    <div className="card-grid">
      {items.map((s) => (
        <ServiceCard
          key={s.id}
          name={s.name}
          price={s.price}
          description={s.description}
        />
      ))}
    </div>
  );
}
