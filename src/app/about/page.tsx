import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about AnTinfoil's mission to bust myths and uncover truth.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-serif text-3xl sm:text-4xl text-navy mb-6">About AnTinfoil</h1>

      <div className="prose">
        <p>
          <strong>AnTinfoil</strong> is a myth-busting blog on a mission to cut
          through the noise. In a world drowning in misinformation, clickbait,
          and conspiracy theories, we believe the truth deserves a louder voice.
        </p>

        <h2>Our Mission</h2>
        <p>
          We investigate popular claims, viral stories, and widely-held beliefs
          to separate fact from fiction. Our goal is simple: give you the real
          story, backed by evidence and research, presented in a way that is
          accessible and engaging.
        </p>

        <blockquote>
          Myth is overrated, truth is overhated.
        </blockquote>

        <h2>What We Cover</h2>
        <p>
          From global issues like ocean pollution and climate narratives, to
          technology myths, psychological misconceptions, political spin, and
          economic half-truths &mdash; we tackle it all. No topic is off limits
          as long as the facts lead the way.
        </p>

        <h2>The Team</h2>
        <p>
          AnTinfoil is run by a small, passionate team of researchers and
          writers who care about getting things right. We are not affiliated with
          any political party, corporation, or lobby group.
        </p>

        <h2>How We Work</h2>
        <ul>
          <li>We identify claims that are widely believed but poorly supported</li>
          <li>We research using primary sources, peer-reviewed studies, and expert interviews</li>
          <li>We present our findings in clear, readable articles</li>
          <li>We update articles when new evidence emerges</li>
        </ul>

        <p>
          Got a myth you want busted? A claim that does not sit right?{" "}
          <a href="/contact">Get in touch</a> and let us know.
        </p>
      </div>
    </div>
  );
}
