import { getProfile } from "@/lib/content";

export const metadata = {
  title: "关于 | Personal Portfolio"
};

export default function AboutPage() {
  const profile = getProfile();

  return (
    <main>
      <section className="page-hero about-hero">
        <div>
          <p className="eyebrow">About</p>
          <h1>{profile.aboutTitle}</h1>
          <p>{profile.aboutIntro}</p>
        </div>
        <img src={profile.aboutImage} alt={`${profile.name} 关于页面图片`} />
      </section>

      <section className="split-band">
        <div>
          <p className="eyebrow">Profile</p>
          <h2>{profile.name}</h2>
        </div>
        <div className="body-copy">
          {profile.longBio.split("\n").map((paragraph) =>
            paragraph.trim() ? <p key={paragraph}>{paragraph}</p> : null
          )}
        </div>
      </section>
    </main>
  );
}
