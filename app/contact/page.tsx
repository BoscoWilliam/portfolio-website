import { getProfile } from "@/lib/content";

export const metadata = {
  title: "联系 | Personal Portfolio"
};

export default function ContactPage() {
  const profile = getProfile();

  return (
    <main>
      <section className="page-hero compact">
        <p className="eyebrow">Contact</p>
        <h1>{profile.contactTitle}</h1>
        <p>{profile.contactIntro}</p>
      </section>

      <section className="contact-band">
        <a href={`mailto:${profile.email}`} className="contact-card">
          <span>Email</span>
          <strong>{profile.email}</strong>
        </a>
        {profile.socialLinks.map((link) => (
          <a href={link.url} key={link.label} target="_blank" rel="noreferrer" className="contact-card">
            <span>{link.label}</span>
            <strong>{link.url.replace(/^https?:\/\//, "")}</strong>
          </a>
        ))}
      </section>
    </main>
  );
}
