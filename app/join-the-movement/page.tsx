import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Join the Movement | BUJHI",
  description: "Help make meaningful education accessible across Bangladesh."
};

const teams = [
  ["Research", "Support literature reviews, study design and ethical evidence collection."],
  ["Curriculum & pedagogy", "Work with educators to create accurate, accessible NCTB-aligned lessons."],
  ["Technology", "Develop and test accessible learning tools and simulations."],
  ["Creative & media", "Make learning visible through illustration, storytelling and design."],
  ["School outreach", "Coordinate supervised workshops and school partnerships."],
  ["Operations & partnerships", "Help organize training, events and transparent reporting."]
];

export default function MovementPage() {
  return <main className="about-page">
    <section className="about-hero"><div>
      <p className="eyebrow">BUJHI Movement · Founding cohort 2027</p>
      <h1>Let's change the way Bangladesh learns.</h1>
      <p>Less memorizing. More understanding. A youth-led initiative connecting technology, research and community action for meaningful education.</p>
    </div></section>
    <section className="promise">
      <p className="eyebrow">Find your contribution</p>
      <h2>One mission. Six ways to help.</h2>
      <div style={{gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,240px),1fr))"}}>
        {teams.map(([title,description])=><article key={title}><h3>{title}</h3><p>{description}</p></article>)}
      </div>
    </section>
    <section className="building">
      <p className="eyebrow">Founding cohort · In preparation</p>
      <h2>Build with purpose.</h2>
      <p>Proposed commitment: 3–5 hours weekly for 12 weeks. Applicants must be 18 or older. Roles are unpaid, with clear deliverables, training and agreed expense reimbursement where available.</p>
      <p>Applications are not yet open. The recruitment form will be activated after the team approves its safeguarding and privacy procedures. Please do not submit personal information through unofficial channels.</p>
      <p>Every volunteer must follow our child safeguarding rules. No unsupervised contact with children or unauthorized research collection is permitted.</p>
      <Link href="/research">Explore the research behind BUJHI</Link>
    </section>
  </main>;
}
