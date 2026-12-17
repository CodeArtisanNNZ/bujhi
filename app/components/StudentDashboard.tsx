"use client";
import BookTitle from "./BookTitle";
import WeeklyStudy from "./WeeklyStudy";
import StudentProfile,{type StudentProfileData} from "./StudentProfile";
import {useLanguage} from "./useLanguage";
import {bookTitle} from "../i18n";
import ResponsiveImage from "./ResponsiveImage";
import CupSteam from "./CupSteam";
import DeskCalendar from "./DeskCalendar";
import RotatingDeskGlobe from "./RotatingDeskGlobe";
import DeskOrientationGate from "./DeskOrientationGate";

import {useEffect,useMemo,useRef,useState} from "react";
import {useRouter} from "next/navigation";
import {
  BookOpen,FileText,LogOut,PenLine,Play,StickyNote,UsersRound,X
} from "lucide-react";
import styles from "../dashboard/dashboard.module.css";
import {
  studentBookCatalog,studentClassKey,studentClassLabels,type NctbBook
} from "../data/nctbBooks";

type Profile=StudentProfileData;
type Drink="boba"|"tea"|"coffee"|"water"|"lemonade";
type Panel="notes"|"practice"|null;

const drinkOptions:{id:Drink;label:string;image:string}[]=[
  {id:"boba",label:"Boba tea",image:"/bobatea.png"},
  {id:"tea",label:"Tea",image:"/classictea.png"},
  {id:"coffee",label:"Coffee",image:"/classiccoffee.png"},
  {id:"water",label:"Water",image:"/glassofwater.png"},
  {id:"lemonade",label:"Lemonade",image:"/lemonade.png"}
];

export default function StudentDashboard(){
  const language=useLanguage();
  const router=useRouter();
  const sceneRef=useRef<HTMLElement|null>(null);
  const[profile,setProfile]=useState<Profile>({class_level:"8"});
  const[userId,setUserId]=useState("");
  const[profileReady,setProfileReady]=useState(false);
  const[selectedBookId,setSelectedBookId]=useState("");
  const[deskLightOn,setDeskLightOn]=useState(true);
  const[drink,setDrink]=useState<Drink>("tea");
  const[drinkOpen,setDrinkOpen]=useState(false);
  const[panel,setPanel]=useState<Panel>(null);
  const[journalOpen,setJournalOpen]=useState(false);
  const journalRef=useRef<HTMLDivElement>(null);
  const[note,setNote]=useState("");

  useEffect(()=>{
    void (async()=>{
      try{
        const response=await fetch("/api/me",{cache:"no-store"});
        if(!response.ok){
          location.replace("/login?role=student");
          return;
        }
        const data=await response.json() as {profile?:Profile;user?:{id:string}};
        if(data.user?.id)setUserId(data.user.id);
        if(data.profile?.role==="teacher"){
          location.replace("/teacher-dashboard");
          return;
        }
        if(data.profile)setProfile(data.profile);
      }catch{
        location.replace("/login?role=student");
        return;
      }finally{
        setProfileReady(true);
      }
    })();

    try{
      const savedNote=localStorage.getItem("bujhi-student-sticky-note");
      if(savedNote)setNote(savedNote);
      const savedDrink=localStorage.getItem("bujhi-student-drink") as Drink|null;
      if(savedDrink&&drinkOptions.some(item=>item.id===savedDrink))setDrink(savedDrink);
      const savedLamp=localStorage.getItem("bujhi-student-desk-lamp");
      if(savedLamp==="off")setDeskLightOn(false);
    }catch{}
  },[]);

  const classKey=studentClassKey(profile.class_level);
  const books=studentBookCatalog[classKey];
  const selectedBook=useMemo<NctbBook>(()=>books.find(book=>book.id===selectedBookId)||books[0],[books,selectedBookId]);
  const firstName=profile.full_name?.trim().split(" ")[0]||"Student";
  const activeDrink=drinkOptions.find(item=>item.id===drink)||drinkOptions[1];

  useEffect(()=>{
    setSelectedBookId(current=>books.some(book=>book.id===current)?current:books[0]?.id||"");
  },[books]);

  function scrollToJournal(){
    journalRef.current?.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
  }

  useEffect(()=>{
    if(journalOpen)scrollToJournal();
  },[journalOpen]);

  async function logout(){
    try{await fetch("/api/auth/logout",{method:"POST"})}catch{}
    try{
      localStorage.removeItem("bujhi-demo-auth");
      localStorage.removeItem("bujhi-demo-user");
    }catch{}
    location.href="/login?role=student";
  }

  function openBook(book:NctbBook){
    setSelectedBookId(book.id);
    router.push(`/student-dashboard/books/${classKey}/${book.id}`);
  }

  function chooseDrink(next:Drink){
    setDrink(next);
    setDrinkOpen(false);
    try{localStorage.setItem("bujhi-student-drink",next)}catch{}
  }

  function saveNote(value:string){
    setNote(value);
    try{localStorage.setItem("bujhi-student-sticky-note",value)}catch{}
  }

  function toggleDeskLamp(){
    setDeskLightOn(current=>{
      const next=!current;
      try{localStorage.setItem("bujhi-student-desk-lamp",next?"on":"off")}catch{}
      return next;
    });
  }

  if(!profileReady){
    return <main className={styles.page}><div className={styles.studentLoading}>Opening your study desk…</div></main>;
  }

  return <main className={`${styles.page} ${deskLightOn?"":styles.pageDim}`}>
    <DeskOrientationGate bangla={language==="bn"}/>
    {userId&&<div className={styles.profileDock}><StudentProfile profile={profile} userId={userId} onSave={p=>setProfile(prev=>({...prev,...p}))}/></div>}
    <section ref={sceneRef} className={styles.referenceDesk} aria-label={`Bujhi ${studentClassLabels[classKey]} study desk`}>
      <div className={styles.dynamicClass}>
        <div className={styles.classPill}>
          <strong>{studentClassLabels[classKey]}</strong>
          <span>NCTB 2026 · {books.length} books</span><a href="#study-journal-panel" onClick={event=>{event.preventDefault();if(journalOpen)scrollToJournal();else setJournalOpen(true)}} style={{color:"inherit",fontSize:12,textDecoration:"underline"}}>{language==="bn"?"সাপ্তাহিক পড়ার খাতা":"Weekly study journal"}</a>
        </div>
      </div>

      <div className={styles.dynamicProfile}>
        <strong data-user-content={profile.full_name?true:undefined}>{firstName}</strong>
        <button type="button" onClick={logout} aria-label="Log out"><LogOut/></button>
      </div>

      <div className={styles.shelfMeta}>
        <strong>{studentClassLabels[classKey]} bookshelf</strong>
        <span>Scroll the shelf · choose any NCTB textbook</span>
      </div>

      <div className={styles.bookHotspots} aria-label={`${studentClassLabels[classKey]} NCTB textbooks`}>
        {books.map(book=><button
          type="button"
          key={book.id}
          className={selectedBook.id===book.id?styles.bookSelected:""}
          style={{backgroundColor:book.accent}}
          onClick={()=>openBook(book)}
          onMouseEnter={()=>setSelectedBookId(book.id)}
          aria-label={book.englishTitle}
          title={book.englishTitle}
        >
          <span className={styles.bookGlyph}>{book.glyph}</span>
          <span className={styles.bookTitle}><BookTitle book={book}/></span>
          <small>NCTB</small>
        </button>)}
      </div>

      <div className={styles.studyNotebook}>
        <div className={styles.notebookBinding} aria-hidden="true"/>
        <p>{studentClassLabels[classKey]} · My study desk</p>
        <h1><BookTitle book={selectedBook}/></h1>
        <span>{selectedBook.englishTitle} · Open the book page to read the PDF or learn the lesson.</span>
        <button type="button" onClick={()=>openBook(selectedBook)}><Play size={16}/> Open this book</button>
        <small>Every book has its own PDF + Learn Lesson page.</small>
      </div>

      <nav className={styles.actionHotspots} aria-label="Study tools">
        <button type="button" onClick={()=>openBook(selectedBook)}><FileText size={18}/>Selected book</button>
        <button type="button" onClick={()=>classKey==="8" ? router.push(`/learn/class-8/${selectedBook.id}/chapter-1/practice`) : setPanel("practice")}><PenLine size={18}/>Practice</button>
        <button type="button" onClick={()=>setPanel("notes")}><StickyNote size={18}/>My notes</button>
        <button type="button" onClick={()=>setJournalOpen(open=>!open)} aria-expanded={journalOpen} aria-controls="study-journal-panel" data-no-translate style={journalOpen?{background:"var(--accent-solid)",color:"#fff"}:undefined}><BookOpen size={18} aria-hidden="true"/><span>{language==="bn"?"আমার পড়ার খাতা":"My Study Journal"}</span></button>
      </nav>

      <div className={styles.deskSurface} aria-hidden="true"/>
      <div className={styles.deskScene}>
        <div className={styles.lamp} data-lit={deskLightOn} aria-hidden="true">
          <img className={styles.studentLampImage} src="/homepage-lamp-reference.webp" width={820} height={1230} alt="" draggable={false}/>
          <svg className={styles.unlitBulb} preserveAspectRatio="xMinYMax meet" viewBox="0 0 820 1230" aria-hidden="true"><defs><radialGradient id="student-unlit-shade" cx="45%" cy="40%" r="65%"><stop stopColor="#625345"/><stop offset=".5" stopColor="#3e3127"/><stop offset="1" stopColor="#201a16"/></radialGradient></defs><ellipse cx="632" cy="362" rx="185" ry="43" transform="rotate(-29 632 362)" fill="url(#student-unlit-shade)"/></svg>
        </div>

        <button
          type="button"
          className={`${styles.roomLightSwitch} ${deskLightOn?styles.lightOn:styles.lightOff}`}
          onClick={toggleDeskLamp}
          aria-pressed={deskLightOn}
          aria-label={deskLightOn?"Dim the desk":"Brighten the desk"}
        >
          <span className={styles.roomLightTrack} aria-hidden="true">
            <span className={`${styles.roomLightState} ${styles.roomLightOff}`}>OFF</span>
            <span className={`${styles.roomLightState} ${styles.roomLightOn}`}>ON</span>
            <span className={styles.roomLightThumb}><i/></span>
          </span>
        </button>

        <div className={styles.moneyPlant} role="img" aria-label="Money plant">
          <ResponsiveImage sizes="360px" src="/29e8b631-9c79-4996-b225-405227aa1153.png" alt="" draggable={false} loading="eager"/>
        </div>

        <RotatingDeskGlobe className={styles.studentGlobe} showFact={false}/>

        <aside className={styles.drinkArea}>
          <button type="button" className={styles.cupHotspot} onClick={()=>setDrinkOpen(value=>!value)} aria-expanded={drinkOpen} aria-label={`Change desk drink: ${activeDrink.label}`}>
            <span key={drink} className={styles.drinkImageFrame} aria-hidden="true">
              {(drink==="tea"||drink==="coffee")&&<CupSteam drink={drink}/>}
              <ResponsiveImage className={styles.drinkImage} sizes="180px" src={activeDrink.image} alt="" draggable={false}/>
            </span>
            <span className={styles.drinkLabel}>{activeDrink.label} · Change</span>
          </button>
          {drinkOpen&&<div className={styles.drinkMenu}>
            <div className={styles.drinkMenuTitle}>Choose a drink</div>
            {drinkOptions.map(item=><button type="button" key={item.id} className={drink===item.id?styles.drinkActive:""} onClick={()=>chooseDrink(item.id)} aria-pressed={drink===item.id}>
              <span className={styles.drinkThumb} aria-hidden="true"><ResponsiveImage sizes="80px" src={item.image} alt="" draggable={false}/></span><span>{item.label}</span>
            </button>)}
          </div>}
        </aside>
      </div>
      <div className={styles.deskFooter}>
        <DeskCalendar className={styles.liveCalendar}/>
        <label className={`${styles.stickyHotspot} ${styles.stickyNoteLabel}`} data-no-translate>
          <strong className={styles.stickyNoteTitle}>Sticky Note</strong>
          <textarea
            className={styles.inlineStickyNote}
            aria-label="Sticky Note"
            value={note}
            onChange={event=>saveNote(event.target.value)}
            maxLength={500}
            data-no-translate
            data-user-content="true"
            spellCheck={false}
          />
        </label>
      </div>
    </section>

    <div ref={journalRef} id="study-journal-panel" hidden={!journalOpen} style={{display:journalOpen?undefined:"none",scrollMarginTop:"calc(var(--nav-height, 76px) + 16px)"}}>
      <WeeklyStudy key={classKey}/>
    </div>
    {panel&&<div className={styles.overlay} onMouseDown={event=>{if(event.currentTarget===event.target)setPanel(null)}}>
      <section className={styles.panel}>
        <button type="button" className={styles.closeButton} onClick={()=>setPanel(null)} aria-label="Close"><X/></button>
        {panel==="notes"&&<>
          <div className={styles.panelHeader}><span className={styles.noteHeaderIcon}><StickyNote/></span><div><p>Personal notes</p><h2>My sticky note</h2><small>Saved automatically on this device for now.</small></div></div>
          <textarea className={styles.noteEditor} value={note} onChange={event=>saveNote(event.target.value)} placeholder="Write something you want to remember..." maxLength={500}/>
          <div className={styles.noteMeta}><span>{note.length}/500</span><strong>Saved automatically</strong></div>
        </>}
        {panel==="practice"&&<>
          <div className={styles.panelHeader}><span style={{background:selectedBook.accent}}>{selectedBook.glyph}</span><div><p>Practice</p><h2><BookTitle book={selectedBook}/></h2><small>{studentClassLabels[classKey]}</small></div></div>
          <div className={styles.practiceCards}>
            <article><strong>Quick check</strong><p>Short questions will connect to this textbook's lesson content.</p><button disabled>Coming with lessons</button></article>
            <article><strong>Practice set</strong><p>Topic-wise exercises will appear after lesson content is added.</p><button disabled>Coming with lessons</button></article>
            <article><strong>Try again</strong><p>Revision will use the student's progress in this book.</p><button disabled>Coming with progress data</button></article>
          </div>
        </>}
      </section>
    </div>}
  </main>;
}
