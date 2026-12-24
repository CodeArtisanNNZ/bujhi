const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),ts=require("typescript"),vm=require("node:vm");
const root=path.resolve(__dirname,"../../../.."),cache=new Map();
function load(file){
 const filename=path.resolve(root,file);if(cache.has(filename))return cache.get(filename).exports;
 const module={exports:{}};cache.set(filename,module);
 const code=ts.transpileModule(fs.readFileSync(filename,"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}}).outputText;
 const localRequire=id=>{if(id.endsWith(".css"))return {default:{}};if(!id.startsWith("."))return require(id);const base=path.resolve(path.dirname(filename),id);return load(fs.existsSync(base+".ts")?base+".ts":fs.existsSync(base+".tsx")?base+".tsx":path.join(base,"index.ts"));};
 vm.runInNewContext("(function(require,module,exports){"+code+"\n})",{console})(localRequire,module,module.exports);return module.exports;
}
const {studyBooks}=load("app/data/class8StudyBooks.ts");
const {class8IctChapters}=load("app/data/class8Ict.ts");
const {makeChecks,makeExamples,misconceptionFor}=load("app/learn/class-8/teaching/teacherNoteContent.ts");
const caseExamples=load("app/learn/class-8/teaching/cases.ts").cases;
test("each of all 22 Class 8 books' entries has two learning examples and three nonempty checks",()=>{
 assert.equal(studyBooks.length,22);
 for(const book of studyBooks)for(const entry of book.entries){
  const c=caseExamples[book.id+":"+entry.number];
  const examples=makeExamples(book.id,entry,c?.scene[0]??entry.title,c?.prompt[0]??entry.guide.question,c?.answer[0]??entry.guide.answer,!!c);
  assert.equal(examples.length,2,book.id+":"+entry.number);
  assert(examples.every(e=>e.situation.length>0&&e.explanation.length>0));
  const checks=makeChecks(entry,c?.prompt[0]??entry.guide.activity,c?.answer[0]??entry.guide.answer,!!c);
  assert.equal(checks.length,3,book.id+":"+entry.number);
  assert.equal(new Set(checks.map(q=>q.prompt)).size,3,book.id+":"+entry.number);
  assert(checks.every(q=>q.answer.length>0));
 }
});
test("every ICT lesson has a second distinct solved example and actual misconception",()=>{
 const all=class8IctChapters.flatMap(c=>c.lessons);
 assert.equal(all.length,27);
 for(const lesson of all){
  const entry={number:lesson.number,title:lesson.title,pages:lesson.pages,guide:{summary:lesson.summary,outcomes:lesson.outcomes,remember:lesson.remember,question:lesson.questions[0].prompt,answer:lesson.questions[0].answer,activity:lesson.activity,terms:lesson.terms.map(t=>[t.term,t.meaning])}};
  const examples=makeExamples("ict",entry,lesson.example,entry.guide.question,entry.guide.answer,true);
  assert(examples.every(e=>e.worked),lesson.title);
  assert.notEqual(examples[0].situation,examples[1].situation);
  assert.equal(makeChecks(entry,entry.guide.question,entry.guide.answer,true,lesson.questions).length,3);
  assert(misconceptionFor("ict",entry),lesson.title);
 }
});
test("note renders nine expandable sections and three collapsed checks",()=>{
 const React=require("react"),{renderToStaticMarkup}=require("react-dom/server"),TeacherNote=load("app/learn/class-8/teaching/TeacherNote.tsx").default;
 const book=studyBooks.find(b=>b.id==="mathematics"),entry=book.entries[0],c=caseExamples["mathematics:1"];
 const html=renderToStaticMarkup(React.createElement(TeacherNote,{bookId:book.id,title:book.title,entry,pdfPath:book.pdfPath,scene:c.scene[0],prompt:c.prompt[0],answer:c.answer[0],examTip:"সূত্র লেখো।",practiceHref:"/learn/class-8/mathematics/chapter-1/practice"}));
 assert.equal((html.match(/aria-expanded="/g)||[]).length,9);assert.equal((html.match(/উত্তর ও ব্যাখ্যা/g)||[]).length,3);
 assert(!/<details[^>]*\sopen/.test(html));assert(html.includes(book.pdfPath.replace(/&/g,"&amp;")));assert(html.includes("শুনে বুঝি"));
});
