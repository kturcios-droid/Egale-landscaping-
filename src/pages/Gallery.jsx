const photos = [
  {
    id: "photo1",
    src: "public/images/gardeing .jpeg",
    alt: "person gardening in a flower bed",
    caption: "we garden!",
  },
  {
    id: "photo2",
    src: "public/images/square box hedge.jpg",
    alt: "Square box hedge",
    caption: "We design hedges",
  },
  {
    id: "photo3",
    src: "public/images/mulch.jpeg",
    alt: "Mulch",
    caption: "We mulch!",
  },
];

export default function Gallery() {
  return (
    <>
      <h1>Gallery</h1>
      <p>Click a photo to enlarge it. Hover to preview.</p>
      <ul className="thumbs">
        {photos.map((p) => (
          <li key={p.id}>
            <figure>
              <a href={`#${p.id}`}>
                <img src={p.src} alt={p.alt} />
              </a>
              <figcaption>{p.caption}</figcaption>
            </figure>
            <div className="lightbox" id={p.id}>
              <a href="#_" className="close" aria-label="Close photo">
                &times;
              </a>
              <img src={p.src} alt={p.alt} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
