import Expertise from "@/components/Expertise";
import { strategy } from "@/lib/content";
export default function ExpertisePage() {
  return (
    <main id="main-content" className="shell route-page">
      <header className="page-heading">
        <p className="eyebrow">02 / The engineering atlas</p>
        <h1>
          Creative instinct.
          <br />
          <em>Technical depth.</em>
        </h1>
        <p>
          Full-stack engineering across web, mobile, databases, and enterprise
          software. Architecture and AI-assisted workflows, from idea to client
          delivery.
        </p>
      </header>
      <Expertise full />
      <section className="strategy">
        <p className="eyebrow">From possibility to production</p>
        <h2>Considered at every step.</h2>
        <div className="strategy-path">
          {strategy.map((s) => (
            <article key={s.phase}>
              <span className="step-number">{s.phase}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
        <div className="deployment glass">
          <span className="eyebrow">From interface to infrastructure</span>
          <div>
            React &amp; Next.js <span>↔</span> React Native &amp; Expo{" "}
            <span>↔</span> Supabase &amp; PostgreSQL <span>↔</span> Prisma &amp;
            Odoo
          </div>
        </div>
      </section>
    </main>
  );
}
