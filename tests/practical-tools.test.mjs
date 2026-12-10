import assert from "node:assert/strict";
import { test } from "node:test";

import { compareAgencies, csvEscape, exportCsv, makeCalendar, scriptStats } from "../src/lib/practical-tools.ts";

test("script analysis correctly counts narration and target", () => {
  const r = scriptStats("One two three four five", 150, 1);
  assert.equal(r.words, 5);
  assert.equal(r.seconds, 2);
  assert.equal(r.targetWords, 150);
  assert.equal(r.difference, -145);
});
test("script analysis bounds invalid speed and handles empty scripts", () => {
  assert.equal(scriptStats("", 0, 8).seconds, 0);
  assert.equal(scriptStats("one two", Infinity, 8).wpm, 140);
});
test("calendar builds valid UTC dates and exact weekly slots", () => {
  const schedule = makeCalendar({start:"2026-12-10",weeks:4,weekly:2,niche:"YouTube",topics:"Pricing\nEditing",format:"mixed"});
  assert.equal(schedule.length, 8);
  assert.deepEqual(schedule.map(s=>s.date).slice(0,4),["2026-12-10","2026-12-13","2026-12-17","2026-12-20"]);
  assert.ok(schedule.every(item=>item.title && item.format && item.stage==="Idea"));
});
test("calendar rejects invalid dates, caps slots and remains deterministic", () => {
  const a={start:"2026-12-10",weeks:13,weekly:7,niche:"Creators",topics:"",format:"shorts"};
  assert.equal(makeCalendar({...a,start:"not-a-date"}).length,0);
  assert.equal(makeCalendar(a).length,91);
  assert.deepEqual(makeCalendar(a),makeCalendar(a));
});
test("agency scoring weights sum to one hundred and cost allocation is safe", () => {
  const a={name:"A",monthlyFee:2000,videos:4,revisions:2,relevantWork:4,reporting:4,ownership:4,communication:4};
  const b={...a,name:"B",videos:0,relevantWork:5,reporting:5,ownership:5,communication:5};
  const result=compareAgencies([a,b]);
  assert.equal(result[0].score,100);
  assert.equal(result[0].costPerVideo,null);
  assert.equal(result[1].score,80);
  assert.equal(result[1].costPerVideo,500);
});
test("CSV escapes quotes, separators and newlines", () => {
  assert.equal(csvEscape('A,"great"\nscript'),'"A,""great""\nscript"');
  assert.equal(exportCsv([["Date","Title"],["2026-12-10",'Cost, "explained"']]),'Date,Title\r\n2026-12-10,"Cost, ""explained"""');
});

test("calendar rejects impossible dates rather than silently rolling into another month", () => {
  const opts={start:"2026-02-30",weeks:4,weekly:2,niche:"Business",topics:"Ideas",format:"mixed"};
  assert.deepEqual(makeCalendar(opts),[]);
});
test("CSV neutralizes spreadsheet formulas without changing ordinary numeric cells", () => {
  assert.ok(csvEscape("=1+1").startsWith("'"));
  assert.ok(csvEscape("+SUM(1,1)").includes("'+SUM"));
  assert.ok(csvEscape("@SUM(1,1)").includes("'@SUM"));
  assert.equal(csvEscape(-25),"-25");
  assert.equal(csvEscape("normal title"),"normal title");
});
