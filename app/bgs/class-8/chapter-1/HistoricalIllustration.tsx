import styles from "./chapter.module.css";

// Sourced archival works and photographs; captions distinguish later depictions from historical events.
const assets = {
  "ship": {
    "src": "/bgs-scenes/archives/real-ship.webp",
    "caption": "ইস্ট ইন্ডিয়া কোম্পানির নৌবহর (১৮০৩)",
    "credit": "Royal Museums Greenwich; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:A_fleet_of_East_Indiamen_at_sea.jpg"
  },
  "earlyShip": {
    "src": "/bgs-scenes/archives/real-earlyShip.webp",
    "caption": "ইস্ট ইন্ডিয়া কোম্পানির জাহাজ (আনু. ১৬৮৫)",
    "credit": "Isaac Sailmaker; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:Two_views_of_an_East_Indiaman_of_the_time_of_King_William_III.jpg"
  },
  "rupee": {
    "src": "/bgs-scenes/archives/real-rupee.webp",
    "caption": "মুর্শিদাবাদ টাকশালের কোম্পানির রুপি",
    "credit": "C. J. Brown, The Coins of India (1922); public domain",
    "source": "https://commons.wikimedia.org/wiki/File:EIC_rupee%2C_Murshidabad.jpg"
  },
  "fort": {
    "src": "/bgs-scenes/archives/real-fort.webp",
    "caption": "ফোর্ট উইলিয়াম ও রাইটার্স বিল্ডিং (১৭৮৬)",
    "credit": "Thomas Daniell; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:Old_Fort_William_plate15.jpg"
  },
  "harvest": {
    "src": "/bgs-scenes/archives/real-harvest.webp",
    "caption": "বাংলার ফসলের মাঠ ও নৌকা (১৯০৫)",
    "credit": "India Illustrated; Courtesy of Special Collections, University of Houston Libraries; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:From_the_Harvest_Fields_of_Bengal.jpg"
  },
  "village": {
    "src": "/bgs-scenes/archives/real-village.webp",
    "caption": "ঔপনিবেশিক যুগের বাংলার গ্রাম (আনু. ১৯০৫)",
    "credit": "Detroit Publishing Co.; Library of Congress; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:Calcutta._Bengal_village_LCCN2017658188.jpg"
  },
  "factory": {
    "src": "/bgs-scenes/archives/real-factory.webp",
    "caption": "ম্যানচেস্টারের সুতাকল (আনু. ১৮৯২)",
    "credit": "Seeley & Co.; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:In_a_Cotton_Factory%2C_Manchester%2C_c.1892.jpg"
  },
  "education": {
    "src": "/bgs-scenes/archives/real-education.webp",
    "caption": "কলকাতায় মেয়েদের স্কুল প্রতিষ্ঠা (১৮৫০)",
    "credit": "Historical engraving; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:Founding_of_a_Hindoo_female_school_in_Cornwallis-Square_at_Calcutta.jpg"
  },
  "dry": {
    "src": "/bgs-scenes/archives/real-dry.webp",
    "caption": "শুষ্ক মাটি, বাংলাদেশ (২০২১; খরার আধুনিক উদাহরণ)",
    "credit": "Ashraful Islam Shimul; CC BY 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Cracked_dry_soil_in_Bangladesh.jpg",
    "license": "https://creativecommons.org/licenses/by/4.0/"
  },
  "irrigation": {
    "src": "/bgs-scenes/archives/real-irrigation.webp",
    "caption": "খরার সময়ে বাংলায় সেচের চিত্র (১৮৭৪; পরবর্তী দুর্ভিক্ষের উদাহরণ)",
    "credit": "Illustrated London News, 24 January 1874; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:Famine_in_Bengal%2C_Indian_mode_of_irrigation_ILN_1874.jpg"
  },
  "grain": {
    "src": "/bgs-scenes/archives/real-grain.webp",
    "caption": "গঙ্গায় শস্য পরিবহনের নৌকা (১৮৭৪)",
    "credit": "Illustrated London News, 21 March 1874; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:FamineInBengalGrainBoatsOnGanges1874.jpg"
  },
  "relief": {
    "src": "/bgs-scenes/archives/real-relief.webp",
    "caption": "দুর্ভিক্ষে ত্রাণ পৌঁছানো (১৮৭৪; ১৭৭০-এর ছবি নয়)",
    "credit": "The Graphic, 4 April 1874; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:The_Famine_in_Bengal%2C_arrival_of_relief_at_a_distressed_village_-_The_Graphic_1874.jpg"
  },
  "office": {
    "src": "/bgs-scenes/archives/real-office.webp",
    "caption": "ফোর্ট উইলিয়াম থেকে কলকাতার দৃশ্য (১৮০৭)",
    "credit": "Edward Orme, publisher; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:Company_rule_calcutta_from_ftwilliam.jpg"
  },
  "muslinProcess": {
    "src": "/bgs-scenes/archives/real-muslinProcess.webp",
    "caption": "ঢাকার মসলিন তৈরির বিভিন্ন ধাপ (১৮৬৬)",
    "credit": "John Forbes Watson; Library of Congress; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:Processes_in_the_Manufacture_of_Dacca_Muslins.png"
  },
  "scarcity": {
    "src": "/bgs-scenes/archives/real-scarcity.webp",
    "caption": "ভারতে খাদ্যসংকট নিয়ে ব্যঙ্গচিত্র (১৭৯৪; ১৭৭০-এর প্রত্যক্ষ চিত্র নয়)",
    "credit": "Charles Knight / Henry Singleton; Royal Museums Greenwich; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:Scarcity_in_India_RMG_PZ4974_(cropped).jpg"
  },
  "map": {
    "src": "/bgs-scenes/archives/real-map.webp",
    "caption": "কাশিমবাজার ও মুর্শিদাবাদ (আনু. ১৭৪৯-এর মানচিত্র; ১৯১১ প্রকাশ)",
    "credit": "French colonial survey service; Archives nationales de France; BnF; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:Cossimbazar_Murshidabad_mid_18th_century.jpg"
  },
  "palace": {
    "src": "/bgs-scenes/archives/real-palace.webp",
    "caption": "বালিয়াটি জমিদারবাড়ি, মানিকগঞ্জ (২০১১-এর ছবি)",
    "credit": "Tanmoy Mishra; CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Baliati_Zamindar_Bari.JPG",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "battle": {
    "src": "/bgs-scenes/archives/real-battle.webp",
    "caption": "পলাশীর যুদ্ধ: পরবর্তী চিত্রায়ণ",
    "credit": "Allan Stewart; Hutchinson's Story of the Nations; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:The_battle_of_Plassey%2C_June_23%2C_1757.jpg"
  },
  "cover": {
    "src": "/bgs-scenes/archives/cover.webp",
    "caption": "চুঁচুড়ায় ওলন্দাজ বাণিজ্যকেন্দ্র (১৭৮৭)",
    "credit": "William Hodges; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:A_View_of_Chinsura_the_Dutch_settlement_in_Bengal%3B_by_William_Hodges%2C_1787.jpg"
  },
  "muslin": {
    "src": "/bgs-scenes/archives/muslin.webp",
    "caption": "বাংলার তাঁতি: ঢাকার প্রাচীন শিল্পের চিত্র",
    "credit": "Charles D'Oyly, Antiquities of Dacca; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:A_Tantee_or_Indian_weaver.jpg"
  },
  "plassey": {
    "src": "/bgs-scenes/archives/plassey.webp",
    "caption": "পলাশীর পরে ক্লাইভ ও মীর জাফর: চিত্রকর্ম",
    "credit": "Francis Hayman; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:Robert_Clive_and_Mir_Jafar_after_the_Battle_of_Plassey%2C_1757_by_Francis_Hayman.jpg"
  },
  "diwani": {
    "src": "/bgs-scenes/archives/diwani.webp",
    "caption": "দেওয়ানি লাভ (১৭৬৫): পরবর্তী চিত্রকর্ম",
    "credit": "Benjamin West; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:Shah_'Alam_conveying_the_grant_of_the_Diwani_to_Lord_Clive.jpg"
  },
  "proclamation": {
    "src": "/bgs-scenes/archives/proclamation.webp",
    "caption": "কলকাতায় রাজকীয় ঘোষণাপাঠ (১৮৫৯-এর প্রকাশনা)",
    "credit": "Illustrated London News; public domain",
    "source": "https://commons.wikimedia.org/wiki/File:Reading_the_Queen's_Proclamation_of_direct_British_rule_at_Calcutta.jpg"
  }
} as const;
type AssetName = keyof typeof assets;
const scenes = {
  "tradeArrival": [
    "earlyShip",
    "cover"
  ],
  "tradeGrowth": [
    "muslinProcess",
    "cover"
  ],
  "tradeDispute": [
    "rupee"
  ],
  "authority": [
    "map",
    "fort"
  ],
  "conflict": [
    "battle"
  ],
  "conspiracy": [
    "plassey"
  ],
  "palashi": [
    "battle"
  ],
  "shift": [
    "diwani"
  ],
  "revenue": [
    "harvest",
    "rupee"
  ],
  "landRevenue": [
    "village",
    "palace"
  ],
  "control": [
    "fort",
    "diwani"
  ],
  "capital": [
    "map",
    "office"
  ],
  "inequality": [
    "village",
    "palace"
  ],
  "agricultureWeaving": [
    "muslin",
    "harvest"
  ],
  "industry": [
    "muslinProcess",
    "factory"
  ],
  "participation": [
    "education"
  ],
  "empire": [
    "ship",
    "factory"
  ],
  "drought": [
    "dry"
  ],
  "cropLoss": [
    "irrigation"
  ],
  "taxBurden": [
    "rupee"
  ],
  "famine": [
    "scarcity"
  ],
  "bucketTrade": [
    "rupee"
  ],
  "bucketPower": [
    "fort"
  ],
  "bucketPlot": [
    "plassey"
  ]
} as const satisfies Record<string, readonly AssetName[]>;
export type HistoricalScene = keyof typeof scenes;

export default function HistoricalIllustration({name,className}:{name:HistoricalScene;className?:string}){
  const works= scenes[name];
  return <span className={[styles.archivalScene,className].filter(Boolean).join(" ")} data-archive-scene={name}>
    {works.map(key => {
      const work = assets[key];
      const license = "license" in work ? work.license : undefined;
      return <span key={key} className={styles.archivalWork}>
        <a className={styles.archivalImageLink} href={work.source} target="_blank" rel="noreferrer" title={work.credit}>
          <img src={work.src} alt={work.caption} loading="lazy" decoding="async" />
        </a>
        <span className={styles.archivalCaption}>{work.caption} · <a href={work.source} target="_blank" rel="noreferrer" title={work.credit}>উৎস</a>{license&&<> · <a href={license} target="_blank" rel="noreferrer">{work.credit} (আকার পরিবর্তিত)</a></>}</span>
      </span>;
    })}
  </span>;
}
