"use client";

import Link from "next/link";
import { useLanguage } from "../components/useLanguage";
import styles from "../join-the-movement/movement.module.css";

export default function ResearchPage() {
  const bn = useLanguage() === "bn";
  const t = (en: string, bangla: string) => bn ? bangla : en;
  const photos = [
    {src:"teacher-interview-blue-2",caption:t("Teacher conversation · 30 September 2026","শিক্ষকের সঙ্গে আলোচনা · ৩০ সেপ্টেম্বর ২০২৬"),alt:t("A team member speaking with a teacher at a desk","শিক্ষকের সঙ্গে টেবিলে বসে কথা বলছেন দলের একজন সদস্য")},
    {src:"school-environment",caption:t("School visit · October 2026","বিদ্যালয় পরিদর্শন · অক্টোবর ২০২৬"),alt:t("A school courtyard and buildings","বিদ্যালয়ের প্রাঙ্গণ ও ভবন")},
    {src:"school-conversations",caption:t("Discussion with school staff · October 2026","বিদ্যালয়ের কর্মীদের সঙ্গে আলোচনা · অক্টোবর ২০২৬"),alt:t("Team members discussing education with school staff","বিদ্যালয়ের কর্মীদের সঙ্গে দলের আলোচনা")},
    {src:"fieldwork-team",caption:t("Travelling for fieldwork · October 2026","মাঠপর্যায়ের কাজের পথে · অক্টোবর ২০২৬"),alt:t("Team members travelling together","দলের সদস্যরা একসঙ্গে ভ্রমণ করছেন")}
  ];
  return <main className={styles.page} data-no-translate lang={bn ? "bn" : "en"}>
    <div className={styles.wrap}>
      <div className={styles.masthead}><span>BUJHI / {t("RESEARCH JOURNAL","গবেষণা")}</span><span>{t("Bangladesh · 2026–27","বাংলাদেশ · ২০২৬–২৭")}</span></div>
      <header className={styles.hero}>
        <div><h1>{t("What happens after a student closes the textbook?","বই বন্ধ করার পর শিক্ষার্থীর কী মনে থাকে?")}</h1>
          <p className={styles.lead}>{t("BUJHI began with a question about the difference between remembering an answer and understanding it. We are developing a research programme with a planned cohort of 16 undergraduate volunteers, two per division, to investigate that difference in Bangladeshi classrooms.","উত্তর মনে রাখা আর বিষয়টি বোঝার মধ্যে কী পার্থক্য? এই প্রশ্ন থেকেই বুঝির যাত্রা। আট বিভাগ থেকে দুজন করে মোট ১৬ জন স্নাতক পর্যায়ের স্বেচ্ছাসেবী নিয়ে বাংলাদেশের শ্রেণিকক্ষে সেই পার্থক্য নিয়ে গবেষণার প্রস্তুতি চলছে।")}</p>
          <div className={styles.actions}><a className={styles.button} href="#study">{t("Read the proposed study","প্রস্তাবিত গবেষণা পড়ুন")}</a><Link className={styles.textLink} href="/join-the-movement">{t("Join the research team","গবেষণা দলে যোগ দিন")}</Link></div>
        </div>
        <figure className={styles.photo}><img src="/research/teacher-interview-blue-1-1200.webp" srcSet="/research/teacher-interview-blue-1-480.webp 480w, /research/teacher-interview-blue-1-1200.webp 1200w" sizes="(max-width:760px) 90vw, 40vw" width="1200" height="900" alt={t("BUJHI team member listening to a teacher during a conversation","একজন শিক্ষকের কথা শুনছেন বুঝির দলের সদস্য")}/><figcaption>{t("From the BUJHI fieldwork archive · 30 September 2026","বুঝির মাঠপর্যায়ের কাজের ছবি · ৩০ সেপ্টেম্বর ২০২৬")}</figcaption></figure>
      </header>
      <section className={styles.section} id="study">
        <div className={styles.split}>
          <div><span className={styles.label}>{t("Study in preparation","গবেষণার প্রস্তুতি চলছে")}</span><h2>{t("Does interactive science learning improve understanding?","ইন্টারঅ্যাকটিভ বিজ্ঞান পাঠ কি বিষয় বুঝতে সাহায্য করে?")}</h2><p className={styles.lead}>{t("A proposed study of Class 8 science in Bangladesh. The design and sample size will be finalized with an academic supervisor.","বাংলাদেশের অষ্টম শ্রেণির বিজ্ঞান নিয়ে প্রস্তাবিত গবেষণা। গবেষণার পদ্ধতি ও অংশগ্রহণকারীর সংখ্যা তত্ত্বাবধায়কের সঙ্গে চূড়ান্ত করা হবে।")}</p></div>
          <div><dl className={styles.facts}>
            <div><dt>{t("Learning conditions","শেখার পদ্ধতি")}</dt><dd>{t("Textbook vs. matched interactive lesson","পাঠ্যবই ও সমমানের ইন্টারঅ্যাকটিভ পাঠ")}</dd></div>
            <div><dt>{t("Primary outcome","প্রধান মূল্যায়ন")}</dt><dd>{t("Conceptual understanding","বিষয়বস্তুর অনুধাবন")}</dd></div>
            <div><dt>{t("Assessment","মূল্যায়ন")}</dt><dd>{t("Before, after and delayed follow-up","পাঠের আগে, পরে ও কিছুদিন পর")}</dd></div>
            <div><dt>{t("Status","অবস্থা")}</dt><dd>{t("Protocol proposed; no results yet","পরিকল্পনা প্রস্তাবিত; ফলাফল এখনো নেই")}</dd></div>
          </dl>
          <div className={styles.prompt}><span className={styles.label}>{t("An illustrative assessment item","মূল্যায়নের একটি নমুনা")}</span><p>{t("A raisin is left in a bowl of water overnight. Why does it become larger? Explain rather than name the process.","একটি কিশমিশ সারা রাত পানিতে ভিজিয়ে রাখা হলো। এটি ফুলে ওঠে কেন? শুধু প্রক্রিয়ার নাম না বলে কারণ ব্যাখ্যা করো।")}</p><details><summary>{t("What would an understanding-based answer look like?","বুঝে দেওয়া উত্তর কেমন হতে পারে?")}</summary><p>{t("Water moves into the raisin through selectively permeable membranes by osmosis, causing it to swell. The example illustrates application of a concept; it is not a validated test item and no responses are collected.","অভিস্রবণের মাধ্যমে পানি অর্ধভেদ্য পর্দা পেরিয়ে কিশমিশের ভেতরে প্রবেশ করে। ফলে সেটি ফুলে ওঠে। এটি ধারণা প্রয়োগের নমুনা; যাচাইকৃত পরীক্ষার প্রশ্ন নয় এবং কোনো উত্তর সংগ্রহ করা হচ্ছে না।")}</p></details></div>
          </div>
        </div>
      </section>
      <section className={styles.section} id="fieldwork">
        <span className={styles.label}>{t("Field notes · September–October 2026","মাঠপর্যায়ের কাজ · সেপ্টেম্বর–অক্টোবর ২০২৬")}</span>
        <h2>{t("Time spent with schools and teachers","বিদ্যালয় ও শিক্ষকদের সঙ্গে কাটানো সময়")}</h2>
        <p className={styles.lead}>{t("These photographs document early conversations and visits. They are not evidence that BUJHI improves learning. Interview findings will be published only when verified and authorized.","এই ছবিগুলো প্রাথমিক আলোচনা ও বিদ্যালয় পরিদর্শনের স্মৃতি। এগুলো বুঝির কার্যকারিতার প্রমাণ নয়। সাক্ষাৎকারের তথ্য যাচাই ও অনুমতি পাওয়ার পর প্রকাশ করা হবে।")}</p>
        <div className={styles.folio}>{photos.map(photo=><figure className={styles.photo} key={photo.src}><img src={`/research/${photo.src}-1200.webp`} srcSet={`/research/${photo.src}-480.webp 480w, /research/${photo.src}-1200.webp 1200w`} sizes="(max-width:430px) 90vw, 45vw" width="1200" height="900" alt={photo.alt} loading="lazy"/><figcaption>{photo.caption}</figcaption></figure>)}</div>
      </section>
      <section className={styles.section}>
        <div className={styles.split}><div><h2>{t("How we will report our research","গবেষণার ফলাফল কীভাবে প্রকাশ করব")}</h2><p className={styles.lead}>{t("This journal will hold the approved protocol, study findings and limitations once available.","অনুমোদিত গবেষণা পরিকল্পনা, ফলাফল ও সীমাবদ্ধতা এখানে প্রকাশ করা হবে।")}</p></div><div><p>{t("Before recruiting children or collecting data, we need academic supervision, ethics review, school permission, parental consent and student assent. Results will be reported even if the intervention shows no improvement.","শিশুদের গবেষণায় অন্তর্ভুক্ত করা বা তথ্য সংগ্রহের আগে একাডেমিক তত্ত্বাবধান, নৈতিক অনুমোদন, বিদ্যালয়ের অনুমতি, অভিভাবকের সম্মতি এবং শিক্ষার্থীর সম্মতি লাগবে। উন্নতি না দেখা গেলেও ফলাফল প্রকাশ করা হবে।")}</p><Link className={styles.textLink} href="/join-the-movement">{t("Contribute to BUJHI Research","বুঝির গবেষণায় অংশ নিন")}</Link></div></div>
      </section>
    </div>
  </main>;
}
