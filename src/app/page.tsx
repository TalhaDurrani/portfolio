import Hero from "@/components/Hero";
import Artifacts from "@/components/Artifacts";
import Expertise from "@/components/Expertise";
import ContactForm from "@/components/ContactForm";
import Proposition from "@/components/Proposition";
export default function Home() {
  return (
    <main id="main-content">
      <div id="hero">
        <Hero />
      </div>
      <Proposition />
      <div id="artifacts">
        <Artifacts />
      </div>
      <div id="expertise" className="shell section-space">
        <Expertise />
      </div>
      <section id="contact" className="shell contact-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">03 / What comes next</p>
            <h2>
              Let’s make
              <br />
              <em>something matter.</em>
            </h2>
          </div>
          <p className="section-description">
            For ambitious projects.
            <br />
            And teams that think differently.
          </p>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
