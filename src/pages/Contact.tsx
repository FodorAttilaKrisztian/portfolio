import { LinkPill } from '../components/LinkPill'
import { Callout, Page, Section } from '../components/ui'
import { profile } from '../content'

/* ===========================================================================
   CONTACT
   ---------------------------------------------------------------------------
   Deliberately an email address and not a contact form.

   A form needs a server to receive the message, which on a static host means a
   third-party service, an account, and a dependency that can stop working
   without telling you. It also brings the submitted message inside GDPR, which
   is a lot of obligation for a portfolio. A visible address always works and a
   recruiter can use it from a phone.

   This page also carries the two compliance items the guideline requires:
   the AI-use note (CK-40) and third-party attribution (CK-36). They are here
   rather than hidden in a footer, because the point of stating them is that
   they are read.
   =========================================================================== */

export function Contact() {
  return (
    <Page
      eyebrow="Contact"
      title="Get in touch"
      lead="Email is the surest way to reach me. I am glad to talk about internships, junior roles, or any of the limits sections in the projects."
    >
      <div className="flex flex-wrap items-center gap-3">
        <LinkPill
          link={{ label: profile.email, href: `mailto:${profile.email}`, kind: 'email' }}
          variant="solid"
        />
        {profile.links.map((l) => (
          <LinkPill key={l.href} link={l} />
        ))}
      </div>

      <p className="mt-6 text-sm text-ink-faint">
        Based in {profile.location}. Open to remote work and to relocating within the EU.
      </p>

      {/* --- GUIDELINE CK-40 --- */}
      {profile.aiNote && (
        <Section index="01" title="How I used AI tools">
          <Callout label="Disclosure" tone="brand">
            <p>{profile.aiNote}</p>
            <p className="mt-3 text-sm text-ink-faint">
              Stated because publishing bodies require disclosure of AI assistance and the same
              reasoning applies here. The useful part is not the disclosure itself but saying how the
              output was checked.
            </p>
          </Callout>
        </Section>
      )}

      {/* --- GUIDELINE CK-36 --- */}
      {profile.attributions && profile.attributions.length > 0 && (
        <Section
          index="02"
          title="Credits and licences"
          subtitle="Everything on this site that someone else made, with its licence. Listed as visible text rather than buried in a comment, which is what the attribution conventions actually ask for."
        >
          <div className="overflow-x-auto rounded-[var(--radius)] border border-border">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-surface-2">
                  <th scope="col" className="label px-4 py-3 text-left font-normal">
                    What
                  </th>
                  <th scope="col" className="label px-4 py-3 text-left font-normal">
                    Author
                  </th>
                  <th scope="col" className="label px-4 py-3 text-left font-normal">
                    Licence
                  </th>
                </tr>
              </thead>
              <tbody>
                {profile.attributions.map((a, i) => (
                  <tr key={a.what} className={i > 0 ? 'border-t border-border' : ''}>
                    <th scope="row" className="px-4 py-3 text-left align-top font-medium text-ink">
                      {a.what}
                    </th>
                    <td className="px-4 py-3 align-top text-ink-muted">
                      {a.author}
                      <a
                        href={a.source}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="mt-0.5 block font-mono text-xs break-all text-ink-faint hover:text-brand"
                      >
                        {a.source}
                      </a>
                    </td>
                    <td className="px-4 py-3 align-top font-mono text-xs text-ink-muted">{a.licence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 max-w-prose text-sm leading-relaxed text-ink-faint">
            Per-project licences for datasets, pretrained models and third-party code are listed in the
            credits section of each case study.
          </p>
        </Section>
      )}
    </Page>
  )
}
