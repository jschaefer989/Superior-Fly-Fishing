const features = [
  {
    title: "Fly Rods and Reels",
    description:
      "From trusted rod makers to fresh reel drops, matched to local waters.",
    icon: "ROD",
  },
  {
    title: "Huge Selection of Waders",
    description:
      "Try-before-you-buy sizing for men and women, plus boots and layering.",
    icon: "WDR",
  },
  {
    title: "Packs, Clothing and More",
    description:
      "Packs, gloves, hats, and on-the-water essentials ready for your kit.",
    icon: "PK",
  },
  {
    title: "Thousands of Flies",
    description:
      "Local favorites, classic patterns, and seasonal hatches in-stock.",
    icon: "FLY",
  },
  {
    title: "Fly Tying Materials",
    description:
      "Materials for warmwater, coldwater, and saltwater tying sessions.",
    icon: "TY",
  },
  {
    title: "Spey Gear",
    description:
      "Lines, tips, and rods built for powerful swings and smooth casts.",
    icon: "SPY",
  },
];

const brands = [
  "Simms",
  "Sage",
  "OPST",
  "Scientific Anglers",
  "Redington",
  "Ross",
  "Hatch",
  "RIO",
  "Costa",
  "Buff",
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-card">
          <div className="hero-title">Superior Fly Angler</div>
          <h1>Your One-Stop Fly Shop for 20+ Years</h1>
          <p>
            Since 1997, we have carried the gear, flies, and local know-how
            anglers need for the North Country and beyond. Stop in for a coffee,
            check the latest rods, and get dialed for the season.
          </p>
          <div className="hero-actions">
            <button className="primary" type="button">
              Shop the store
            </button>
            <button className="outline" type="button">
              Plan a guide day
            </button>
          </div>
        </div>
      </section>

        <section className="section features">
          <div className="section-heading">
            <h2>Shop essentials for every water</h2>
            <p>
              Stocked with proven brands, seasonal favorites, and expert help
              to get you on the river faster.
            </p>
          </div>
          <div className="feature-grid">
            {features.map((item) => (
              <article className="feature-card" key={item.title}>
                <div className="feature-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section brands">
          <div className="brand-strip">
            {brands.map((brand) => (
              <span className="brand-pill" key={brand}>
                {brand}
              </span>
            ))}
          </div>
        </section>

        <section className="section photo-section">
          <div className="photo-panel">
            <div className="photo-overlay">
              <h3>Fresh from the river</h3>
              <p>
                Daily shop updates, local reports, and seasonal flies with a
                Northwoods touch.
              </p>
              <button className="outline" type="button">
                View river report
              </button>
            </div>
          </div>
          <div className="photo-copy">
            <h2>Built around the Brule and the North Shore.</h2>
            <p>
              Walk in for fly tying materials, Spey setups, and a deep
              selection of patterns matched to the water you are fishing. Our
              team tracks the seasons so your gear is ready when you are.
            </p>
            <div className="callout">
              <strong>Open daily</strong>
              <span>Stop by for gear checks and local advice.</span>
            </div>
          </div>
        </section>
        </>
  );
}
