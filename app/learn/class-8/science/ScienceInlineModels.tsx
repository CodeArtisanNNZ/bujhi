"use client";
import { useState } from "react";
import { groups } from "../../../data/class8Science";
import styles from "./chapter-two-feed.module.css";
const embed: Record<number, string> = { 3: "diffusion", 4: "seed-germination", 5: "neuron-signal" };
const clamp = (x: number, min: number, max: number) => Math.max(min, Math.min(max, x));
type Props = { bn: boolean };
function language(bn: boolean) {
  return (bangla: string, english: string) => (bn ? bangla : english);
}
const button = (text: string, fn: () => void, active?: boolean) => (
  <button type="button" aria-pressed={active} onClick={fn}>
    {text}
  </button>
);
const slider = (
  label: string,
  value: number,
  min: number,
  max: number,
  change: (v: number) => void,
) => (
  <label className={styles.rangeLabel}>
    {label} <b>{value}</b>
    <input
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={(e) => change(+e.target.value)}
    />
  </label>
);
const note = (text: string) => <p className={styles.modelNote}>{text}</p>;
const art = (children: React.ReactNode, label: string) => (
  <svg viewBox="0 0 320 210" className={styles.cellArt} role="img" aria-label={label}>
    {children}
  </svg>
);

function Classification({ bn }: Props) {
  const t = language(bn);
  const [animalIndex, setAnimalIndex] = useState(0);
  const [selection, setSelection] = useState(0);
  const animal = groups[animalIndex % groups.length];
  return (
    <div className={styles.sim}>
      <h3>{t("প্রাণীর পরিচয় খুঁজি", "Find the animal’s group")}</h3>
      <div className={styles.animalWord}>{bn ? animal.example.bn : animal.example.en}</div>
      <div className={styles.switches}>
        {button(t("মেরুদণ্ডী", "Vertebrate"), () => setSelection(1), selection === 1)}
        {button(t("অমেরুদণ্ডী", "Invertebrate"), () => setSelection(2), selection === 2)}
      </div>
      {selection > 0 &&
        note(
          (selection === (animal.branch === "vertebrate" ? 1 : 2)
            ? t("ঠিক! ", "Correct! ")
            : t("আবার ভাবো। ", "Think again. ")) +
            (bn ? animal.name.bn : animal.name.en) +
            " · " +
            (bn ? animal.feature.bn : animal.feature.en),
        )}
      <button
        className={styles.action}
        onClick={() => {
          setAnimalIndex((x) => (x + 1) % groups.length);
          setSelection(0);
        }}
      >
        {t("পরের প্রাণী", "Next animal")}
      </button>
    </div>
  );
}

function Atom({ bn }: Props) {
  const t = language(bn);
  const [protonOffset, setProtonOffset] = useState(0);
  const [neutronOffset, setNeutronOffset] = useState(0);
  const [electronSetting, setElectronSetting] = useState(1);
  const protons = protonOffset + 1,
    neutrons = neutronOffset + 1,
    electrons = clamp(protons + electronSetting - 1, 0, 20);
  return (
    <div className={styles.sim}>
      <h3>{t("নিজের পরমাণু বানাও", "Build an atom")}</h3>
      {art(
        <>
          <circle cx="160" cy="105" r="70" stroke="#8398a7" fill="none" strokeDasharray="4 4" />
          <circle cx="160" cy="105" r="39" fill="#e9d9cc" />
          {Array.from({ length: protons + neutrons }, (_, i) => (
            <circle
              key={i}
              cx={160 + Math.cos(i * 2.4) * Math.sqrt(i) * 7}
              cy={105 + Math.sin(i * 2.4) * Math.sqrt(i) * 7}
              r="6"
              fill={i < protons ? "#a33b41" : "#718895"}
            />
          ))}
          {Array.from({ length: electrons }, (_, i) => (
            <circle
              key={i}
              cx={160 + 70 * Math.cos((i * 6.283) / electrons)}
              cy={105 + 70 * Math.sin((i * 6.283) / electrons)}
              r="5"
              fill="#3f7765"
            />
          ))}
        </>,
        t("পরমাণুর সরল মডেল", "Simplified atom model"),
      )}
      {slider(t("প্রোটন", "Protons"), protons, 1, 10, (v) => setProtonOffset(v - 1))}
      {slider(t("নিউট্রন", "Neutrons"), neutrons, 1, 12, (v) => setNeutronOffset(v - 1))}
      {slider(t("ইলেকট্রন পরিবর্তন", "Electron change"), electronSetting - 1, -1, 1, (v) =>
        setElectronSetting(v + 1),
      )}
      <strong>
        Z = {protons} · A = {protons + neutrons} · {t("আধান", "Charge")} = {protons - electrons}
      </strong>
      {note(
        t(
          "এটি কেবল কণার সংখ্যা দেখানোর মডেল; প্রকৃত ইলেকট্রন কক্ষপথ নয়।",
          "Particle-count model, not literal electron orbits.",
        ),
      )}
    </div>
  );
}

function Gravity({ bn }: Props) {
  const t = language(bn);
  const [massOffset, setMassOffset] = useState(0);
  const [moon, setMoon] = useState(0);
  const mass = massOffset + 1,
    g = moon ? 1.62 : 9.81;
  return (
    <div className={styles.sim}>
      <h3>{t("চাঁদে ওজন কত?", "How much would you weigh on the Moon?")}</h3>
      {art(
        <>
          <circle cx="160" cy="130" r="68" fill={moon ? "#9f9b91" : "#4f879a"} />
          <rect x="139" y="37" width="42" height="38" rx="8" fill="#a33b41" />
          <path
            d="M160 80 V110 M151 101 L160 110 L169 101"
            stroke="#a33b41"
            strokeWidth="3"
            fill="none"
          />
        </>,
        t("মহাকর্ষ", "Gravity"),
      )}
      <div className={styles.switches}>
        {button(t("পৃথিবী", "Earth"), () => setMoon(0), moon === 0)}
        {button(t("চাঁদ", "Moon"), () => setMoon(1), moon === 1)}
      </div>
      {slider(t("ভর (kg)", "Mass (kg)"), mass, 1, 80, (v) => setMassOffset(v - 1))}
      <strong>W = mg = {(mass * g).toFixed(1)} N</strong>
      {note(
        t(
          "ভর একই থাকে; অভিকর্ষজ ত্বরণ বদলালে ওজন বদলায়।",
          "Mass stays the same; weight changes with gravity.",
        ),
      )}
    </div>
  );
}

function Reaction({ bn }: Props) {
  const t = language(bn);
  const [hydrogen, setHydrogen] = useState(0);
  const [oxygen, setOxygen] = useState(0);
  const [water, setWater] = useState(0);
  return (
    <div className={styles.sim}>
      <h3>{t("পরমাণু গুনে বিক্রিয়া মেলাও", "Balance hydrogen reaction by counting atoms")}</h3>
      <div className={styles.formula}>
        {hydrogen} H₂ + {oxygen} O₂ → {water} H₂O
      </div>
      {slider("H₂", hydrogen, 0, 6, setHydrogen)}
      {slider("O₂", oxygen, 0, 6, setOxygen)}
      {slider("H₂O", water, 0, 6, setWater)}
      <strong>
        H: {2 * hydrogen} → {2 * water} · O: {2 * oxygen} → {water}
      </strong>
      {note(
        hydrogen > 0 && oxygen > 0 && water > 0 && hydrogen === water && 2 * oxygen === water
          ? t("সমীকরণটি এখন সমতাযুক্ত!", "Balanced!")
          : t("দুই পাশে প্রতিটি মৌলের পরমাণু সমান করো।", "Make the atom counts match on both sides."),
      )}
    </div>
  );
}

function Circuit({ bn }: Props) {
  const t = language(bn);
  const [voltageOffset, setVoltageOffset] = useState(0);
  const [resistanceOffset, setResistanceOffset] = useState(0);
  const [closed, setClosed] = useState(0);
  const voltage = voltageOffset + 1,
    resistance = resistanceOffset + 1,
    current = closed ? voltage / resistance : 0;
  return (
    <div className={styles.sim}>
      <h3>{t("সুইচ টিপে বর্তনী চালাও", "Close the switch and light the circuit")}</h3>
      {art(
        <>
          <path
            d="M70 55 H250 V155 H185 M135 155 H70 V55"
            stroke={closed ? "#c58c38" : "#8d999c"}
            strokeWidth="6"
            fill="none"
          />
          <circle
            cx="160"
            cy="55"
            r="27"
            fill={closed ? "#ffdf72" : "#d4d0c7"}
            stroke="#867251"
            strokeWidth="3"
          />
          <path
            d={closed ? "M135 155 H185" : "M135 155 L180 132"}
            stroke="#92714b"
            strokeWidth="5"
          />
          <rect x="55" y="85" width="30" height="42" rx="3" fill="#9b3439" />
          <text x="70" y="111" textAnchor="middle" fill="white" fontSize="15">
            +
          </text>
        </>,
        t("সাধারণ বর্তনী", "Simple circuit"),
      )}
      <button className={styles.action} onClick={() => setClosed(closed ? 0 : 1)}>
        {closed ? t("সুইচ খোলো", "Open switch") : t("সুইচ বন্ধ করো", "Close switch")}
      </button>
      {slider(t("ভোল্টেজ (V)", "Voltage (V)"), voltage, 1, 12, (v) => setVoltageOffset(v - 1))}
      {slider(t("রোধ (Ω)", "Resistance (Ω)"), resistance, 1, 12, (v) => setResistanceOffset(v - 1))}
      <strong>I = {current.toFixed(2)} A</strong>
      {note(t("আদর্শ সরল বর্তনীর মডেল।", "Ideal simple circuit model."))}
    </div>
  );
}

function Litmus({ bn }: Props) {
  const t = language(bn);
  const [ph, setPh] = useState(0);

  return (
    <div className={styles.sim}>
      <h3>{t("অম্ল না ক্ষার?", "Acid or base?")}</h3>
      <div className={styles.phScale}>
        {Array.from({ length: 15 }, (_, i) => (
          <button
            key={i}
            aria-label={"pH " + i}
            aria-pressed={i === ph}
            style={{ background: "hsl(" + i * 18 + ",65%,55%)" }}
            onClick={() => setPh(i)}
          >
            {i}
          </button>
        ))}
      </div>
      {slider("pH", ph, 0, 14, setPh)}
      <strong>
        {ph < 7 ? t("অম্লীয়", "Acidic") : ph > 7 ? t("ক্ষারীয়", "Basic") : t("নিরপেক্ষ", "Neutral")}
      </strong>
      <div className={styles.litmus}>
        <span style={{ background: ph > 7 ? "#436fa8" : "#b7434d" }}>
          {t("লাল লিটমাস", "Red litmus")}
        </span>
        <span style={{ background: ph < 7 ? "#b7434d" : "#436fa8" }}>
          {t("নীল লিটমাস", "Blue litmus")}
        </span>
      </div>
      {note(
        t(
          "কাগজের রং বদলানো লক্ষ্য করো; pH স্কেলটি শিক্ষামূলক।",
          "Observe the litmus colour changes; this is an educational pH model.",
        ),
      )}
    </div>
  );
}

function Reflection({ bn }: Props) {
  const t = language(bn);
  const [angleOffset, setAngleOffset] = useState(0);
  const angle = angleOffset + 10,
    dx = Math.tan((angle * Math.PI) / 180) * 78;
  return (
    <div className={styles.sim}>
      <h3>{t("আলোর প্রতিফলন", "Reflect angleOffset ray of light")}</h3>
      {art(
        <>
          <path d="M15 145 H305" stroke="#7799a5" strokeWidth="8" />
          <path d="M160 20 V190" stroke="#788a91" strokeDasharray="5 5" />
          <path
            d={"M" + (160 - dx) + " 67 L160 145 L" + (160 + dx) + " 67"}
            fill="none"
            stroke="#d89a29"
            strokeWidth="4"
          />
          <circle cx="160" cy="145" r="4" fill="#a33b41" />
          <text x="160" y="20" textAnchor="middle" fill="currentColor" fontSize="11">
            normal
          </text>
        </>,
        t("আলোকরশ্মি", "Light ray"),
      )}
      {slider(t("আপতন কোণ", "Angle of incidence"), angle, 10, 55, (v) => setAngleOffset(v - 10))}
      <strong>i = r = {angle}°</strong>
      {note(t("কোণ দুটি অভিলম্ব থেকে মাপা হয়।", "Both angles are measured from the normal."))}
    </div>
  );
}

function Orbit({ bn }: Props) {
  const t = language(bn);
  const [degrees, setDegrees] = useState(0);
  const [size, setSize] = useState(0);
  const [moon, setMoon] = useState(0);
  const angle = (degrees * Math.PI) / 180,
    r = 55 + size * 10;
  return (
    <div className={styles.sim}>
      <h3>{t("উপগ্রহের পথ অনুসরণ করো", "Trace degrees satellite’s orbit")}</h3>
      {art(
        <>
          <circle cx="160" cy="105" r="39" fill="#4f879a" />
          <ellipse
            cx="160"
            cy="105"
            rx={r}
            ry={r * 0.65}
            stroke="#8d999c"
            strokeDasharray="5 5"
            fill="none"
          />
          <circle
            cx={160 + r * Math.cos(angle)}
            cy={105 + r * 0.65 * Math.sin(angle)}
            r="10"
            fill={moon ? "#b9bdc3" : "#bc8436"}
          />
        </>,
        t("কক্ষপথের সরল মডেল", "Simplified orbit"),
      )}
      {slider(t("কক্ষপথে অবস্থান", "Orbital position"), degrees, 0, 360, setDegrees)}
      {slider(t("কক্ষপথের আকার", "Orbit size"), size, 0, 6, setSize)}
      <div className={styles.switches}>
        {button(t("কৃত্রিম উপগ্রহ", "Artificial satellite"), () => setMoon(0), !moon)}
        {button(t("চাঁদ", "Moon"), () => setMoon(1), !!moon)}
      </div>
      {note(
        t(
          "চিত্রটি স্কেল অনুযায়ী নয়; অবস্থান বদলে কক্ষপথ বোঝো।",
          "Not to scale; explore position along an orbit.",
        ),
      )}
    </div>
  );
}

function Plate({ bn }: Props) {
  const t = language(bn);
  const [foodMask, setFoodMask] = useState(0);
  const food = [
    ["ভাত", "Rice", "শর্করা", "Carbohydrate"],
    ["ডাল", "Lentils", "আমিষ", "Protein"],
    ["মাছ", "Fish", "আমিষ", "Protein"],
    ["সবজি", "Vegetables", "ভিটামিন ও খনিজ", "Vitamins and minerals"],
    ["তেল", "Oil", "স্নেহ পদার্থ", "Fat"],
    ["ফল", "Fruit", "ভিটামিন ও আঁশ", "Vitamins and fibre"],
  ];
  return (
    <div className={styles.sim}>
      <h3>{t("তোমার খাবারের থালা সাজাও", "Build your plate")}</h3>
      <div className={styles.foodPlate}>
        {food.map((f, i) => (
          <button
            key={i}
            type="button"
            aria-pressed={!!(foodMask & (1 << i))}
            onClick={() => setFoodMask((x) => x ^ (1 << i))}
          >
            {bn ? f[0] : f[1]}
            {foodMask & (1 << i) ? " ✓" : ""}
          </button>
        ))}
      </div>
      {food
        .filter((_, i) => foodMask & (1 << i))
        .map((f) => (
          <p key={f[1]} className={styles.modelNote}>
            {bn ? f[0] : f[1]} → {bn ? f[2] : f[3]}
          </p>
        ))}
      {note(
        t(
          "একটি খাবারে একাধিক পুষ্টি থাকতে পারে; এখানে প্রধান উদাহরণ দেখানো হয়েছে।",
          "Foods can contain several nutrients; these are illustrative examples.",
        ),
      )}
    </div>
  );
}

function FoodChain({ bn }: Props) {
  const t = language(bn);
  const [reduced, setReduced] = useState(0);
  const chain = [
    t("ঘাস", "Grass"),
    t("ঘাসফড়িং", "Grasshopper"),
    t("ব্যাঙ", "Frog"),
    t("সাপ", "Snake"),
  ];
  return (
    <div className={styles.sim}>
      <h3>{t("খাদ্যশৃঙ্খলে কী হবে?", "What happens to the food chain?")}</h3>
      <div className={styles.chain}>
        {chain.map((name, i) => (
          <div key={i}>
            <button
              aria-pressed={reduced === i + 1}
              onClick={() => setReduced(reduced === i + 1 ? 0 : i + 1)}
            >
              {name}
              {reduced === i + 1 ? " ↓" : ""}
            </button>
            {i < 3 && <span>→</span>}
          </div>
        ))}
      </div>
      {note(
        [
          t("একটি জীব বেছে নিয়ে তার সংখ্যা কমাও।", "Choose a population to reduce."),
          t(
            "ঘাসফড়িংয়ের খাবার কমবে। ঘাসফড়িং কমলে ব্যাঙেরও খাবার কমতে পারে।",
            "Grasshoppers have less to eat. If their numbers fall, frogs may also find less food.",
          ),
          t(
            "ঘাস কম খাওয়া হবে। কিন্তু ব্যাঙের খাবারও কমবে।",
            "Less grass is eaten, but frogs lose a source of food.",
          ),
          t(
            "ঘাসফড়িং কম শিকার হবে। সাপের খাবার কমে যেতে পারে।",
            "Fewer grasshoppers are eaten. Snakes may have less food.",
          ),
          t(
            "ব্যাঙের শিকারি কমবে। ব্যাঙ বাড়লে আরও ঘাসফড়িং খাওয়া হতে পারে।",
            "Frogs face fewer predators. More frogs could eat more grasshoppers.",
          ),
        ][reduced],
      )}
    </div>
  );
}
const models: Partial<Record<number, React.ComponentType<Props>>> = {
  1: Classification,
  6: Atom,
  7: Gravity,
  8: Reaction,
  9: Circuit,
  10: Litmus,
  11: Reflection,
  12: Orbit,
  13: Plate,
  14: FoodChain,
};
export default function ScienceInlineModels({ chapter, bn }: Props & { chapter: number }) {
  const t = language(bn);
  if (embed[chapter])
    return (
      <div className={styles.embed}>
        <iframe
          loading="lazy"
          src={"/simulations/class-8/" + embed[chapter] + ".html"}
          title={embed[chapter]}
          allowFullScreen
        />
        <a
          href={"/simulations/class-8/" + embed[chapter] + ".html"}
          target="_blank"
          rel="noreferrer"
        >
          {t("পূর্ণ পর্দায় দেখো", "Full screen")} ↗
        </a>
      </div>
    );
  const Model = models[chapter];
  return Model ? <Model bn={bn} /> : null;
}
