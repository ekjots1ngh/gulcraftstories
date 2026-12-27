import type { Metadata } from "next";
import { PageShell, PageIntro } from "@/components/Page";
import { ContactForm } from "@/components/ContactForm";
import { SITE, smsLink, telLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Guljeet Kaur, who makes GulCraftStories, by text, phone, email or Instagram. A real person reads every message.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageIntro
        title="Contact"
        lead="A real person reads every message, usually the maker herself. The quickest answers come by text message."
      />
      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <dl className="t-body flex max-w-[620px] flex-col gap-5">
          <div>
            <dt className="t-small text-ink-soft">Email</dt>
            <dd>
              <a href={`mailto:${SITE.email}`} className="inline-link">
                {SITE.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="t-small text-ink-soft">Phone</dt>
            <dd>
              {SITE.phone}.{" "}
              <a href={smsLink()} className="inline-link">
                Send a text
              </a>{" "}
              or{" "}
              <a href={telLink} className="inline-link">
                call
              </a>
            </dd>
          </div>
          <div>
            <dt className="t-small text-ink-soft">Instagram</dt>
            <dd>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="inline-link">
                @gulcraftstories
              </a>
            </dd>
          </div>
          <div>
            <dt className="t-small text-ink-soft">Replies</dt>
            <dd>Monday to Friday, usually within one working day.</dd>
          </div>
        </dl>

        <ContactForm />
      </div>
    </PageShell>
  );
}
