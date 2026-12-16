import ServiceList from "../components/ui/ServiceList";

export default function Services() {
  return (
    <>
      <h1>Our Services</h1>
      <p>
        Every job starts with a <em>free</em> walk-through of your property.
      </p>
      <ServiceList />
      <aside className="note">
        <h2>How a project works</h2>
        <ol>
          <li>Free consultation and estimates </li>
          <li>Written quote within three days</li>
          <li>Scheduled work with a dedicated crew</li>
          <li>Final walk-through with you</li>
        </ol>
      </aside>
    </>
  );
}
