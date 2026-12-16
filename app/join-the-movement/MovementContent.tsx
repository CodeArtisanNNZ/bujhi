"use client";

import Link from "next/link";
import { useLanguage } from "../components/useLanguage";
import { BookOpen, FlaskConical, ClipboardCheck } from "lucide-react";
import styles from "./movement.module.css";

export default function MovementContent() {
  const bn = useLanguage() === "bn";
  const t = (en: string, bangla: string) => bn ? bangla : en;
  const responsibilities = [
    {Icon: BookOpen, title: t("Literature review", "সাহিত্য পর্যালোচনা"), description: t("Explore existing education research and identify gaps in how students learn.", "বিদ্যমান শিক্ষা গবেষণা পর্যালোচনা করে শিক্ষার্থীদের শেখার সমস্যাগুলো চিহ্নিত করুন।")},
    {Icon: FlaskConical, title: t("Study design", "গবেষণা পদ্ধতি"), description: t("Help develop research questions and learning assessments under academic supervision.", "একাডেমিক তত্ত্বাবধানে গবেষণার প্রশ্ন ও শিখন মূল্যায়ন তৈরিতে সহায়তা করুন।")},
    {Icon: ClipboardCheck, title: t("Evidence & analysis", "তথ্য ও বিশ্লেষণ"), description: t("Support approved data collection, analysis and transparent reporting.", "অনুমোদিত তথ্য সংগ্রহ, বিশ্লেষণ ও স্বচ্ছ প্রতিবেদন তৈরিতে সহায়তা করুন।")}
  ];
  return <main className="about-page" data-no-translate lang={bn ? "bn" : "en"}>
    <section className="about-hero"><div>
      <p className="eyebrow">{t("BUJHI Movement · Founding research cohort 2027", "বুঝি আন্দোলন · প্রতিষ্ঠাতা গবেষণা দল ২০২৭")}</p>
      <h1>{t("Let's change the way Bangladesh learns.", "বাংলাদেশের শেখার পদ্ধতি বদলে দিই।")}</h1>
      <p>{t("Less memorizing. More understanding. Join a youth-led effort to understand how children learn and make education more meaningful.", "মুখস্থ নয়, বুঝে শিখি। শিশুরা কীভাবে শেখে তা বুঝতে এবং শিক্ষাকে অর্থবহ করতে তরুণদের এই উদ্যোগে যোগ দিন।")}</p>
    </div></section>
    <section className={styles.research} aria-labelledby="research-role">
      <p className="eyebrow">{t("Find your contribution", "আপনার অবদানের ক্ষেত্র")}</p>
      <h2 id="research-role">{t("Join the research team.", "গবেষণা দলে যোগ দিন।")}</h2>
      <p className={styles.intro}>{t("Our first founding cohort focuses exclusively on education research.", "আমাদের প্রথম প্রতিষ্ঠাতা দল শুধুমাত্র শিক্ষা গবেষণায় কাজ করবে।")}</p>
      <div className={styles.tasks}>{responsibilities.map(({Icon,title,description})=><article key={title}><Icon aria-hidden="true"/><h3>{title}</h3><p>{description}</p></article>)}</div>
    </section>
    <section className="building">
      <p className="eyebrow">{t("Founding cohort · In preparation", "প্রতিষ্ঠাতা দল · প্রস্তুতি চলছে")}</p>
      <h2>{t("Build with purpose.", "উদ্দেশ্য নিয়ে কাজ করি।")}</h2>
      <p>{t("Proposed commitment: 3–5 hours weekly for 12 weeks. Applicants must be 18 or older. Roles are unpaid, with training and agreed expense reimbursement where available.", "প্রস্তাবিত সময়: ১২ সপ্তাহ, প্রতি সপ্তাহে ৩–৫ ঘণ্টা। আবেদনকারীদের বয়স কমপক্ষে ১৮ বছর হতে হবে। এটি অবৈতনিক স্বেচ্ছাসেবা; প্রশিক্ষণ ও সামর্থ্য অনুযায়ী অনুমোদিত ব্যয় ফেরতের ব্যবস্থা থাকবে।")}</p>
      <p>{t("Applications are not yet open. Recruitment will begin after safeguarding and privacy procedures are approved.", "আবেদন এখনো চালু হয়নি। শিশু সুরক্ষা ও গোপনীয়তা নীতিমালা অনুমোদনের পর নিয়োগ শুরু হবে।")}</p>
      <p>{t("No unsupervised contact with children or unauthorized research collection is permitted.", "তত্ত্বাবধান ছাড়া শিশুদের সঙ্গে যোগাযোগ বা অনুমোদন ছাড়া গবেষণার তথ্য সংগ্রহ করা যাবে না।")}</p>
      <Link href="/research">{t("Explore the research behind BUJHI", "বুঝির পেছনের গবেষণা দেখুন")}</Link>
    </section>
  </main>;
}
