import { publicExperiences, experienceField } from '../lib/experience-list';
import { previousExperience } from '../lib/visitor-pages';
import { creativeDefaults } from '../lib/creative-content';
import { homes, previousHome, isFinished } from '../lib/visitor-pages';
import { homeSummary } from '../lib/residence-summary';
import assert from 'node:assert/strict';
import { schemas,homepageDefault,blank,validateForPublish,defaults } from '../lib/cms-shared';
import { allowedMedia } from '../lib/media-validation';
import { roleAllowed,mayPublish } from '../lib/access-policy';
import { inquirySchema } from '../lib/inquiry-validation';
assert.equal(mayPublish('editor'),false);
assert.equal(mayPublish('admin'),true);
assert.equal(roleAllowed('editor',['owner','admin']),false);
assert.equal(roleAllowed('admin',['owner']),false);
assert.equal(roleAllowed('owner',['owner']),true);
assert.ok(schemas.homepage.safeParse(homepageDefault).success);
assert.equal(schemas.homepage.safeParse({...homepageDefault,primaryUrl:'javascript:alert(1)'}).success,false);
assert.equal(schemas.social.safeParse({name:'Bad',platform:'Other',url:'javascript:alert(1)',enabled:true}).success,false);
assert.equal(schemas.residences.safeParse({...blank('residences'),name:'House',bedrooms:-1}).success,false);
assert.throws(()=>validateForPublish('events',{...blank('events'),title:'A gathering',description:'Ordinary event',lawfulConfirmed:false}));
assert.throws(()=>validateForPublish('events',{...blank('events'),title:'Ayahuasca ceremony',lawfulConfirmed:true}));
assert.throws(()=>validateForPublish('events',{...blank('events'),title:'Workshop',lawfulConfirmed:true,capacity:10,capacityVerified:false}));
assert.equal(allowedMedia(new Uint8Array([60,115,99,114,105,112,116]),'image/png'),false);
assert.equal(allowedMedia(new Uint8Array([137,80,78,71,13,10,26,10]),'image/png'),true);
assert.equal(allowedMedia(new Uint8Array([255,216,255]),'image/jpeg'),true);
assert.equal(allowedMedia(new Uint8Array([60,115,118,103]),'image/svg+xml'),false);
const inquiry={name:'QA Person',email:'qa@example.com',interest:'General Inquiry',message:'An ordinary inquiry with enough detail.',consent:true,startedAt:Date.now()-5000};
assert.equal(inquirySchema.safeParse({...inquiry,consent:false}).success,false);
assert.equal(inquirySchema.safeParse({...inquiry,website:'spam'}).success,false);
assert.equal(inquirySchema.safeParse({...inquiry,arrival:'2026-10-25',departure:'2026-10-24'}).success,false);
assert.ok(inquirySchema.safeParse(inquiry).success);
console.log('PASS roles, publication rules, content validation, safe URLs, upload signatures, and inquiry validation');
// Older saved homepages receive new editorial defaults without losing their copy.
const legacyHome={...homepageDefault};
for(const key of ['philosophyText','healingText','founderText','founderEnabled'])delete legacyHome[key];
const evolved=schemas.homepage.parse({...legacyHome,headline:'An owner-created headline'});
assert.equal(evolved.headline,'An owner-created headline');
// The current editorial defaults include the founder note. An explicit opt-out
// and cleared copy must still survive a subsequent save.
assert.equal(evolved.founderEnabled,creativeDefaults.founderEnabled);
assert.equal(evolved.founderText,creativeDefaults.founderText);
const hidden = schemas.homepage.parse({...legacyHome, founderEnabled:false, founderText:''});
assert.equal(hidden.founderEnabled,false);
assert.equal(hidden.founderText,'');
assert.match(String(evolved.philosophyText),/permaculture/);
assert.match(String(evolved.healingText),/future vision/);
console.log('PASS editorial schema compatibility, owner copy preservation, and optional founder defaults');

// The Homes review reads legacy data without migrating saved records.
const rows = defaults("residences");
const originals = JSON.stringify(rows);
for (const [index, home] of homes.entries()) {
  const row = rows.find(x => x.id === home.id)!;
  assert.deepEqual(homeSummary(home, row.data), {
    name: home.name,
    fact: index === 4 ? "One bedroom, with its own kitchen" : "Two bedrooms",
  });
  assert.equal(previousHome("/stay/" + home.id), "/sanctuaries#" + home.anchor);
}
assert.equal(JSON.stringify(rows), originals);
assert.equal(previousHome("/homes"), "/sanctuaries");
assert(!isFinished("/homes"));
assert(isFinished("/estate"));
assert.equal(previousHome("/gallery"), "/estate");
assert.equal(previousHome("/stay"), "/sanctuaries");
assert.equal(previousHome("/stay/unknown"), undefined);
assert(isFinished("/sanctuaries") && !isFinished("/contact"));
const changes = schemas.residences.parse({
  ...rows[4].data, name: "Edited name", bedrooms: 2, studioKitchen: "No",
});
assert.deepEqual(homeSummary(homes[4], changes), {name:"Edited name", fact:"Two bedrooms"});
console.log("PASS residence display, legacy preservation, published overrides and former residence links");

// A short label is independent of archival service copy and unpublished rows stay hidden.
const facilities = defaults("facilities");
const guide = publicExperiences(facilities);
assert.deepEqual(guide.map(group => group.items.length), [5,4,4]);
const selected = guide.flatMap(group=>group.items);
assert.equal(new Set(selected.map(item=>item.id)).size,13);
assert.equal(selected[0].label, "Horseback riding");
assert.equal(selected.at(-1)?.label, "Wine tasting and a Gold Rush tour");
assert(selected.every(item => experienceField(item.id)?.fallback === item.label));
const garden = facilities.find(row=>row.id==="visit-garden")!;
const draftGarden = schemas.facilities.parse({...garden.data,experienceLabel:"Garden walks"});
assert.equal(publicExperiences([{id:garden.id,data:draftGarden}])[0].items[0].label, "Garden walks");
assert.equal(publicExperiences([]).length,0);
assert(!schemas.facilities.safeParse({...garden.data,experienceLabel:"One\nTwo"}).success);
assert(isFinished("/experiences"));
assert.equal(previousExperience("/services"),"/experiences");
assert.equal(previousExperience("/contact"),undefined);
console.log("PASS 13 published Experiences lines, admin copy, field mapping, omission and redirects");

// Story can display a year without inventing a month and day for past gatherings.
import { previousStory } from '../lib/visitor-pages';
import { gatheringYear } from '../lib/story';
for (const path of ['/philosophy','/meet-the-founder','/healing-earth','/journal'])
  assert.equal(previousStory(path), '/story');
assert(!previousStory('/journal/a-single-entry'));
assert(isFinished('/story'));
assert.equal(gatheringYear({completed:true,date:"2019-11-12"}),"2019");
assert.equal(gatheringYear({completed:false,date:"2019-11-12"}),"");
assert.equal(gatheringYear({completed:true,date:"2999-10-11"}),"");
const past = {...blank('events'), title:'Local sample', slug:'local-sample', date:'', completed:true,
  gatheringYear:'2019', description:'Fixture memory', lawfulConfirmed:true};
const historical = schemas.events.parse(past);
assert.equal(gatheringYear(historical),'2019');
assert.throws(()=>validateForPublish('events',historical));
assert(!schemas.events.safeParse({...past,completed:false}).success);
assert(!schemas.events.safeParse({...past,gatheringYear:'2999'}).success);
assert(!schemas.events.safeParse({...past,date:'2019-01-01'}).success);
assert(!schemas.events.safeParse({...past,gatheringYear:''}).success);
console.log("PASS Story aliases, year-only archive entries and past-only visibility");
