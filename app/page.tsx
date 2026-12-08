const EMAIL = "hello@gfconsulting.dk";

const services = [
  {
    name: "Workflow review",
    description:
      "We map one process from end to end, such as inbound requests, quotes or follow-up, and show what is worth automating and what is not. You get a short written recommendation and a plan.",
    price: "Fixed price.",
  },
  {
    name: "AI quote and inbox automation",
    description:
      "Inbound requests are picked up from your inbox and matched against your customers and products. They are turned into draft quotes in your accounting system, together with draft emails to suppliers and customers. A person approves every quote and every email. Nothing is sent or booked automatically.",
    price: "Fixed price per project.",
  },
  {
    name: "Finance assistant",
    description:
      "Ask about your own numbers in plain language: revenue and costs per month, who owes you money, a simple forecast. The assistant has read-only access to your accounting system.",
    price: "Fixed price.",
  },
  {
    name: "Operations and supervision",
    description:
      "A weekly check of your automations, covering usage, changes, errors and unusual activity, plus a monthly review of whether the setup still fits.",
    price: "Fixed monthly fee, no lock-in.",
  },
];

const caseDetails = [
  {
    term: "Client",
    value: "A small Danish company that sells physical products to businesses.",
  },
  {
    term: "Challenge",
    value:
      "The owners spent much of their time reading inbound requests and building quotes by hand in their accounting system.",
  },
  {
    term: "Solution",
    value:
      "An automation watches the company’s inboxes and logs every request. It suggests the customer and products from the accounting system, creates the draft quote, and drafts the emails to the supplier and the customer. The owners confirm each step in an AI chat assistant. Nothing is sent, booked or paid without a person.",
  },
  {
    term: "Built with",
    value: "n8n, the e-conomic API and an AI chat assistant.",
  },
];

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
        <div className="eyebrow">AI and automation · Frederiksberg, Denmark</div>
        <h1>AI that takes the busywork, not the decisions.</h1>
        <p className="hero-copy">
          GF Consulting ApS helps small businesses automate quotes, email and
          bookkeeping, with a person approving every step.
        </p>
        <a className="primary-action" href={`mailto:${EMAIL}`}>
          Get in touch <span aria-hidden="true">↗</span>
        </a>
      </section>

      <section className="split" id="services" aria-labelledby="services-title">
        <p className="section-label">Services</p>
        <div className="split-content">
          <h2 id="services-title">
            Practical AI and automation for small businesses.
          </h2>
          <p className="lead">
            We help small businesses put AI to work in their daily processes:
            quotes, email and bookkeeping. We use no-code tools that the
            business owns and controls. Every project has a defined scope, a
            fixed price agreed up front, and a clear hand-over.
          </p>
          <ul className="service-list">
            {services.map(({ name, description, price }) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>
                  {description} <span className="price">{price}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="split" id="products" aria-labelledby="products-title">
        <p className="section-label">Products</p>
        <div className="split-content">
          <h2 id="products-title">The Sweetener Guide</h2>
          <p className="lead">
            Scan a food label and see which sweeteners and sugars are in it,
            for people who keep an eye on their blood sugar.
          </p>
          <div className="link-row">
            <a
              className="primary-action"
              href="https://apps.apple.com/app/id6795543234"
            >
              App Store <span aria-hidden="true">↗</span>
            </a>
            <a
              className="primary-action"
              href="https://play.google.com/store/apps/details?id=com.crunchcats.ingredientscanner"
            >
              Google Play <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="https://xn--sdeguiden-l8a.dk/">
              sødeguiden.dk
            </a>
          </div>
        </div>
      </section>

      <section className="split" id="case" aria-labelledby="case-title">
        <p className="section-label">Case</p>
        <div className="split-content">
          <h2 id="case-title">
            Automated quote handling for a Danish product company
          </h2>
          <dl className="detail-list">
            {caseDetails.map(({ term, value }) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="split company" aria-labelledby="company-title">
        <div>
          <p className="section-label">Company information</p>
          <h2 id="company-title">Registered in Denmark</h2>
        </div>
        <dl className="detail-list">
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
