const test = require("node:test");
const assert = require("node:assert/strict");
const {splitStory, subtitles, prompts, metadata} = require("./toolkit");
test("split Hindi without changing sentence order",()=>{
  assert.deepEqual(splitStory("मीरा आई। उसने बीज लगाया। फूल खिले।",2),["मीरा आई।","उसने बीज लगाया। फूल खिले।"]);
});
test("empty and fewer sentences than requested",()=>{
  assert.deepEqual(splitStory("",15),[]);
  assert.equal(splitStory("एक कहानी।",15).length,1);
});
test("SRT exact endpoints and sequential timestamps",()=>{
  const s=subtitles(["एक","दो"],10);
  assert.match(s,/^1\n00:00:00,000 --> 00:00:05,000/);
  assert.match(s,/2\n00:00:05,000 --> 00:00:10,000/);
});
test("consistent character and aspect",()=>{
  const p=prompts(["पहला","दूसरा"],"Meera","Realistic","9:16 vertical");
  assert.ok(p.every(x=>x.image.includes("Meera") && x.image.includes("9:16 vertical")));
  assert.ok(p.every(x=>x.video.includes("no background music")));
});
test("metadata is suggested and includes CTA",()=>{
  assert.match(metadata("मीरा",["पहला"]).title,/मीरा/);
  assert.match(metadata("",["पहला"]).caption,/फॉलो/);
});
