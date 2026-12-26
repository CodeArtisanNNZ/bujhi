import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const sources=['app/learn/class-8/StudyBookReader.tsx','app/ict/class-8/IctChapterReader.tsx'].map(path=>readFileSync(path,'utf8'));
test('shared lesson readers omit duplicate chapter notes and their dead sidebar links',()=>{
  for(const source of sources){
    for(const label of ['এই পাঠ কী শেখাবে','নিজেকে জিজ্ঞেস করো','মনে রাখো','মূল ধারণা','নিজে করি','বাস্তব জীবনে প্রয়োগ'])assert(!source.includes(label),label);
    assert(!source.includes('className={styles.learningGrid}'));
    for(const id of ['remember','questions','concepts','application','examples'])assert(!source.includes('id:"'+id+'"'),id);
  }
});
test('teaching modes, practice, textbook resources, and next/previous controls remain',()=>{
  for(const source of sources){
    for(const id of ['<TeachingModes','<PracticeLink','styles.lessonFooter','মূল NCTB পাঠ্যবই','ফ্রি অডিও','টকিং বুক','আগের পাঠ','পরের পাঠ'])assert(source.includes(id),id);
  }
  assert(!sources[0].includes('<ChapterLab'));
  assert(sources[1].includes('<ChapterOneDigitalLab'));
});
