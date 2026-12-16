import { Link } from "react-router-dom";
import ServiceList from "../components/ui/ServiceList";

export default function Home() {
  return (
    <>
      <section className="hero">
        <picture>
          <source media="(min-width: 700px)" srcSet="/images/grass 1.jpg" />
          <img
            src="/images/grass 1.jpg"
            alt="Freshly landscaped front yard with a stone path"
          />
        </picture>
        <div className="hero-text">
          <h1>Yard work that makes the neighbors stop and look</h1>
          <p>
            Family-owned lawn care and garden design serving Long Island since
            2000
          </p>
          <Link to="/about" className="button">
            Get a free estimate
          </Link>
        </div>
      </section>

      <section>
        <h2>About us</h2>
        <ServiceList limit={3} />
        <p>
          <Link to="/services">See all services</Link>
        </p>
      </section>

      <section>
        <h2>What our customers say</h2>
        <blockquote>
          <p>
            Eagle Landscaping did a fantastic job on our backyard. They were
            professional, efficient, and the results were amazing. We couldn't
            be happier with our new outdoor space!
          </p>
          <cite>Dana M., Rockville Centre</cite>
        </blockquote>
        <p>
          WE HAVE A GITHUB!{" "}
          <a
            href="https://github.com/kturcios-droid/Egale-landscaping-"
            target="_blank"
            rel="noreferrer"
            title="Opens GitHub in a new tab...hopefully"
          >
            GitHub
          </a>{" "}
          BTW, we also have additional contact info{" "}
          <a href="/about#contact">contact details</a>.
        </p>
      </section>
    </>
  );
}
