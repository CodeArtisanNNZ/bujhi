import {test} from "node:test";
import assert from "node:assert/strict";
import {freshNetwork,blankNetwork,addDevice,toggleCable,removeDevice,sendPacket,worlds,orderIsCorrect} from "../app/ict/class-8/interactiveWorldLogic.ts";
test("local printer path survives uplink and router failure",()=>{
 const net={...freshNetwork(),uplink:false,routerPower:false};
 assert.deepEqual(sendPacket(net,"computer","printer").path,["computer","switch","printer"]);
 assert.equal(sendPacket(net,"computer","printer").delivered,true);
 assert.equal(sendPacket(net,"computer","server").delivered,false);
});
test("disconnect and restore computer cable",()=>{
 const net=freshNetwork(),broken=toggleCable(net,"computer","switch");
 assert.equal(sendPacket(broken,"computer","server").delivered,false);
 assert.equal(sendPacket(toggleCable(broken,"switch","computer"),"computer","server").delivered,true);
});
test("wifi and incorrect address prevent corresponding packet delivery",()=>{
 assert.equal(sendPacket({...freshNetwork(),wifi:false},"computer","phone").delivered,false);
 assert.equal(sendPacket({...freshNetwork(),wifi:false},"computer","printer").delivered,true);
 assert.equal(sendPacket({...freshNetwork(),addressValid:false},"computer","server").delivered,false);
});
test("missing and removed components update the graph correctly",()=>{
 let net=blankNetwork();for(const d of ["computer","switch","printer"])net=addDevice(net,d);
 net=toggleCable(toggleCable(net,"computer","switch"),"switch","printer");
 assert.equal(sendPacket(net,"computer","printer").delivered,true);
 assert.equal(sendPacket(removeDevice(net,"switch"),"computer","printer").delivered,false);
 assert.equal(sendPacket(net,"computer","server").delivered,false);
});
test("end devices do not route traffic and remote server requires router",()=>{
 let net=blankNetwork();for(const d of ["computer","phone","printer","server"])net=addDevice(net,d);
 net=toggleCable(toggleCable(toggleCable(net,"computer","phone"),"phone","printer"),"computer","server");
 assert.equal(sendPacket(net,"computer","printer").delivered,false);
 assert.equal(sendPacket(net,"computer","server").delivered,false);
});
test("each chapter contains genuine tasks, feedback, knowledge and projects",()=>{
 assert.equal(Object.keys(worlds).length,5);
 for(const world of Object.values(worlds)){
  assert(world.inspect.length>=3&&world.conversation.length>=1&&world.boss.length>=2);
  for(const question of [world.predict,...world.boss,...world.conversation.map(c=>c.question)]){
   assert.equal(question.choices.filter(c=>c.correct).length,1);
   assert(question.choices.every(c=>c.feedback.length>10));
   assert(question.hint.length>2);
  }
  assert(orderIsCorrect(world.order,world.order));
  assert(!orderIsCorrect([...world.order].reverse(),world.order));
 }
});
