import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=path=>readFileSync(path,'utf8');
test('all shared chapter routes have no mode picker or mini lesson panel; standalone note is preserved',()=>{
 const code=read('app/learn/class-8/teaching/TeachingModes.tsx');
 for(const token of ['কীভাবে শিখতে চাও?','Choose how you learn','Teacher-led','Story-led','Discovery-led','modeGrid','data-mode=','setMode(','setStage('])assert(!code.includes(token),token);
 assert(code.includes('<TeacherNote'));assert(code.includes('className={s.standaloneNote}'));assert(code.includes('aria-expanded={note}'));
 for(const path of ['app/learn/class-8/page.tsx','app/learn/class-8/StudyBookOverview.tsx','app/learn/class-8/home-science/HomeContents.tsx'])assert(!read(path).includes('TeachingStylesIntro'),path);
});
