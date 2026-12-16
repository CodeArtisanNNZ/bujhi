"use client";

import Link from "next/link";
import { useLanguage } from "../components/useLanguage";
import styles from "./movement.module.css";

export default function MovementContent() {
  const bn = useLanguage() === "bn";
  const t = (en: string, bangla: string) => bn ? bangla : en;
  return <main className={styles.page} data-no-translate lang={bn ? "bn" : "en"}>
    <div className={styles.wrap}>
      <div className={styles.masthead}><span>BUJHI / {t("RESEARCH FELLOWSHIP","গবেষণা উদ্যোগ")}</span><span>{t("Founding cohort · 2027","প্রথম গবেষণা দল · ২০২৭")}</span></div>
      <header className={styles.hero}>
        <div>
          <h1>{t("How do children in Bangladesh learn?","বাংলাদেশের শিশুরা কীভাবে শেখে?")}</h1>
          <p className={styles.lead}>{t("We want to find out with a team of curious university students and independent researchers. Our first study will examine whether interactive science lessons help secondary school students understand and remember concepts.","বিশ্ববিদ্যালয়ের শিক্ষার্থী ও গবেষণায় আগ্রহী তরুণদের নিয়ে আমরা এই প্রশ্নের উত্তর খুঁজতে চাই। আমাদের প্রথম গবেষণায় দেখা হবে, ইন্টারঅ্যাকটিভ বিজ্ঞান পাঠ মাধ্যমিকের শিক্ষার্থীদের বিষয় বুঝতে ও মনে রাখতে সাহায্য করে কি না।")}</p>
          <div className={styles.actions}><Link className={styles.button} href="/research">{t("Read the research agenda","গবেষণার পরিকল্পনা দেখুন")} <span aria-hidden="true">↗</span></Link><a className={styles.textLink} href="#participation">{t("Participation details","অংশগ্রহণের বিস্তারিত")}</a></div>
        </div>
        <aside className={styles.note}>
          <span className={styles.label}>{t("A question worth asking","একটি প্রশ্ন")}</span>
          <h2>{t("Knowing the definition is not the same as understanding the idea.","সংজ্ঞা জানা আর বিষয়টি বোঝা এক কথা নয়।")}</h2>
          <p>{t("A student may recite the definition of osmosis, but can they explain what happens to a raisin left in water? This difference is what we want to investigate.","একজন শিক্ষার্থী অভিস্রবণের সংজ্ঞা বলতে পারে। কিন্তু পানিতে কিশমিশ ভিজিয়ে রাখলে কেন ফুলে ওঠে, তা কি ব্যাখ্যা করতে পারে? এমন পার্থক্যই আমরা খতিয়ে দেখতে চাই।")}</p>
        </aside>
      </header>
      <section className={styles.section} id="participation">
        <div className={styles.split}>
          <div><span className={styles.label}>{t("Working with us","আমাদের সঙ্গে কাজ")}</span><h2>{t("Inside the research team","গবেষণা দলের কাজ")}</h2><p className={styles.lead}>{t("No separate departments in this cohort. Everyone contributes to one shared research project according to their skills.","এবার আলাদা কোনো বিভাগ নেই। সবাই নিজের দক্ষতা অনুযায়ী একই গবেষণা প্রকল্পে কাজ করবেন।")}</p></div>
          <ul className={styles.tasks}>
            <li><strong>{t("Read and question","পড়া ও প্রশ্ন করা")}</strong><span>{t("Read relevant studies, compare their findings and identify unanswered questions.","প্রাসঙ্গিক গবেষণাপত্র পড়ে ফলাফল তুলনা করা এবং নতুন গবেষণার প্রশ্ন খুঁজে বের করা।")}</span></li>
            <li><strong>{t("Prepare the study","গবেষণার প্রস্তুতি")}</strong><span>{t("Draft lesson materials and assessment questions with educators and an academic supervisor.","শিক্ষক ও গবেষণা তত্ত্বাবধায়কের সঙ্গে পাঠ ও মূল্যায়নের প্রশ্ন তৈরি করা।")}</span></li>
            <li><strong>{t("Work with evidence","তথ্য নিয়ে কাজ")}</strong><span>{t("After ethics approval, help analyse approved data and write up the findings.","নৈতিক অনুমোদনের পর অনুমোদিত তথ্য বিশ্লেষণ ও গবেষণার ফলাফল লিখতে সাহায্য করা।")}</span></li>
          </ul>
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.split}>
          <div><span className={styles.label}>{t("2027 intake","২০২৭ সালের প্রথম দল")}</span><h2>{t("Joining BUJHI Research","বুঝি গবেষণা দলে যোগদান")}</h2><p className={styles.lead}>{t("We welcome people from different academic backgrounds. Prior publication experience is not required.","বিভিন্ন বিষয়ে পড়াশোনা করা আগ্রহীদের স্বাগত। আগে গবেষণাপত্র প্রকাশের অভিজ্ঞতা থাকা বাধ্যতামূলক নয়।")}</p></div>
          <div><dl className={styles.facts}>
            <div><dt>{t("Minimum age","ন্যূনতম বয়স")}</dt><dd>{t("18 years","১৮ বছর")}</dd></div>
            <div><dt>{t("Weekly commitment","সাপ্তাহিক সময়")}</dt><dd>{t("3–5 hours (proposed)","৩–৫ ঘণ্টা (প্রস্তাবিত)")}</dd></div>
            <div><dt>{t("Duration","মেয়াদ")}</dt><dd>{t("12 weeks (proposed)","১২ সপ্তাহ (প্রস্তাবিত)")}</dd></div>
            <div><dt>{t("Arrangement","কাজের ধরন")}</dt><dd>{t("Unpaid volunteering","অবৈতনিক স্বেচ্ছাসেবা")}</dd></div>
          </dl><p style={{marginTop:18}}>{t("Applications are not open yet. Recruitment will start after privacy and safeguarding arrangements are approved. Work involving children also requires ethics approval and appropriate consent.","আবেদন এখনো চালু হয়নি। গোপনীয়তা ও শিশু সুরক্ষার ব্যবস্থা অনুমোদনের পর নিয়োগ শুরু হবে। শিশুদের নিয়ে গবেষণার জন্য নৈতিক অনুমোদন ও যথাযথ সম্মতি প্রয়োজন।")}</p></div>
        </div>
      </section>
    </div>
  </main>;
}
