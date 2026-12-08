const EMAIL = "gormfrederiksen@hotmail.com";

const companyDetails = [
  { term: "Legal name", value: <>GF Consulting ApS</> },
  { term: "CVR number", value: <>45383490</> },
  {
    term: "Registered address",
    value: (
      <>
        Lykkesholms Allé 11, st. th
        <br />
        1902 Frederiksberg C
        <br />
        Denmark
      </>
    ),
  },
  {
    term: "Business activity",
    value: <>IT consultancy and management of computer facilities</>,
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="GF Consulting home">
          <span className="wordmark-mark" aria-hidden="true">
            GF
          </span>
          <span>GF Consulting ApS</span>
        </a>
        <a className="header-link" href={`mailto:${EMAIL}`}>
          Contact
        </a>
      </header>

      <section className="hero" id="top">
        <div className="eyebrow">
          Independent IT consultancy · Frederiksberg, Denmark
        </div>
        <h1>Clear technology guidance for modern businesses.</h1>
        <p className="hero-copy">
          GF Consulting ApS provides professional IT consulting and technology
          advisory services to businesses.
        </p>
        <a className="primary-action" href={`mailto:${EMAIL}`}>
          Get in touch <span aria-hidden="true">↗</span>
        </a>
      </section>

      <section className="about" aria-labelledby="about-title">
        <p className="section-label">What we do</p>
        <div className="about-content">
          <h2 id="about-title">
            Practical IT consulting, grounded in business needs.
          </h2>
          <p>
            We help companies navigate technology decisions with a clear,
            pragmatic approach. Our work covers IT consulting and the
            management of computer facilities, with advice shaped around each
            organisation’s goals and operating context.
          </p>
        </div>
      </section>

      <section className="company" aria-labelledby="company-title">
        <div>
          <p className="section-label">Company information</p>
          <h2 id="company-title">Registered in Denmark</h2>
        </div>
        <dl className="company-details">
          {companyDetails.map(({ term, value }) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer>
        <div className="footer-title">GF Consulting ApS</div>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <div className="footer-meta">CVR 45383490 · Frederiksberg, Denmark</div>
      </footer>
    </main>
  );
}
