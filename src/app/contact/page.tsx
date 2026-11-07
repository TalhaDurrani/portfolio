import ContactForm from "@/components/ContactForm";
export default function ContactPage() {
  return (
    <main id="main-content" className="shell route-page contact-page">
      <header className="page-heading">
        <p className="eyebrow">03 / Open a channel</p>
        <h1>
          Good things start
          <br />
          with <em>a conversation.</em>
        </h1>
        <p>
          A new product. A complex system. Your next team member.
          <br />
          Let’s explore what we can build together.
        </p>
      </header>
      <ContactForm />
    </main>
  );
}
