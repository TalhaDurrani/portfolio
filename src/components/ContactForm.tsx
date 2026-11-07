import { ArrowUpRight, MapPin, Globe2 } from "lucide-react";
export default function ContactForm() {
  return (
    <div className="contact-grid">
      <form
        className="glass inquiry"
        aria-label="Project inquiry"

      >
        <div className="form-top">
          <span className="eyebrow">01 / Your next chapter</span>
          <span className="status-label">
            <i className="status-dot" />
            Open to conversations
          </span>
        </div>
        <div className="field-row">
          <label htmlFor="client-name">
            Your name
            <input
              id="client-name"
              name="name"
              autoComplete="name"
              placeholder="Alex Morgan"
            />
          </label>
          <label htmlFor="client-email">
            Email address
            <input
              id="client-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="alex@company.com"
            />
          </label>
        </div>
        <label htmlFor="organization">
          Organization / company
          <input
            id="organization"
            name="organization"
            autoComplete="organization"
            placeholder="Where you’re building"
          />
        </label>
        <label htmlFor="project-details">
          Project parameters
          <textarea
            id="project-details"
            name="details"
            rows={4}
            placeholder="A project, an opportunity, or something worth exploring…"
          />
        </label>
        <p id="form-note" className="small">
          Online submission is not connected yet. To discuss a project or
          engineering opportunity, email me directly or start a WhatsApp
          conversation.
        </p>
        <button
          className="button unavailable"
          type="submit"
          disabled
          aria-describedby="form-note"
        >
          Online submission unavailable <ArrowUpRight size={18} />
        </button>
      </form>
      <aside className="contact-aside">
        <span className="eyebrow">Direct connection</span>
        <a className="email-link" href="mailto:contact@talhadurrani.com">
          contact@
          <br />
          talhadurrani.com <ArrowUpRight />
        </a>
        <a
          className="text-link"
          href="https://wa.me/923074278786"
          target="_blank"
          rel="noreferrer"
        >
          Let’s talk on WhatsApp <ArrowUpRight size={16} />
        </a>
        <div className="location">
          <MapPin size={18} />
          <div>
            Islamabad, Capital Territory
            <br />
            Pakistan<small>33.6938° N, 73.0652° E</small>
          </div>
        </div>
        <div className="location">
          <Globe2 size={18} />
          <div>
            Local time zone<small>PKT (UTC+5)</small>
          </div>
        </div>
        <span className="status-label">
          <i className="status-dot" />
          Accepting new projects
        </span>
      </aside>
    </div>
  );
}
