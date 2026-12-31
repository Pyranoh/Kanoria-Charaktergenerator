const test=require("node:test"),assert=require("node:assert/strict");
const R=require("../assets/spell-draft-rules.js");
const d={schema:"kanoria.spell-draft",version:1,ruleset:"kanoria-z1-z3",status:"draft",language:"en",name:"Quiet ribbon",minimumLevel:1,timing:"action",check:"sense",range:"same-zone",kind:"ward",trigger:"",effect:"The ribbon stiffens and stays visible.",damageDie:null,damageType:null,renewal:"instant",cost:{mana:1,scrap:0}};
test("canonical band gates and ritual costs",()=>{
 for(const [lv,tier] of [[1,1],[6,2],[11,3],[16,4]]){
  assert.deepEqual(R.canonicalCost(lv,"work"),{mana:1,scrap:tier});
  assert.deepEqual(R.canonicalCost(lv,"action"),{mana:tier,scrap:0});
 }
 assert.equal(R.validateDraft({...d,minimumLevel:5}).ok,false);
 assert.equal(R.validateDraft({...d,timing:"work",minimumLevel:16,cost:{mana:1,scrap:4}}).ok,true);
});
test("reject additional effects, resources and unsupported timing",()=>{
 assert.equal(R.validateDraft(d).ok,true);
 assert.equal(R.validateDraft({...d,timing:"reaction"}).ok,false);
 assert.equal(R.validateDraft({...d,timing:"reaction",trigger:"When the marked ribbon is touched."}).ok,true);
 assert.equal(R.validateDraft({...d,effect:"Restore Mana to the whole crew."}).ok,false);
 assert.equal(R.validateDraft({...d,status:"known"}).ok,false);
 assert.equal(R.validateDraft({...d,actorId:"Actor.X"}).ok,false);
 assert.equal(R.validateDraft({...d,effect:"Use <script>alert('markup')</script>."}).ok,false);
});
test("one attack with prescribed range and no stacked effects",()=>{
 const a={...d,kind:"damage",check:"aim",range:"one-open-link",damageDie:6,damageType:"fire",effect:"A spark hits one visible target."};
 assert.equal(R.validateDraft(a).ok,true);
 assert.equal(R.validateDraft({...a,effect:"A spark hits one target and applies bleeding."}).ok,false);
 assert.equal(R.validateDraft({...a,effect:"Add 2d6 to this attack."}).ok,false);
 assert.equal(R.validateDraft({...a,range:"same-zone"}).ok,false);
});
