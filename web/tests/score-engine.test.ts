import test from 'node:test';
import assert from 'node:assert/strict';
import {calculate,parameters,platforms,fromInputs,validate,emptyInputs,exampleInputs,band,type Evidence} from '../src/app/scoring/score-engine.ts';
test('weights sum to 100% at both layers',()=>{assert.equal(parameters.reduce((s,p)=>s+p.weight,0),100);for(const p of parameters)assert.ok(Math.abs(p.links.reduce((s,e)=>s+e[1],0)-1)<1e-10);});
test('no evidence is exactly 350 Grow; full extremes are 100 and 1000',()=>{assert.equal(calculate({}).score,350);assert.equal(calculate({}).band,'Grow');assert.equal(calculate(Object.fromEntries(platforms.map(p=>[p,50]))).score,1000);assert.equal(calculate(Object.fromEntries(platforms.map(p=>[p,-50]))).score,100);});
const worked:Evidence={'Hire And Rental':22,'Employee Verification':38,'Communication':12,'Social Media':-10,'Commerce':20,'Education':32,'Productivity':10,'Cybercrime':20,'Financial':35,'Immigration':25};
test('PDF example is 576.06 and Fair; Commerce fraud reduces it to 527',()=>{const result=calculate(worked);assert.equal(result.raw,576.06);assert.equal(result.score,576);assert.equal(result.band,'Fair');assert.deepEqual(result.rows.map(p=>p.points),[159.2,76.6,50.32,82.64,69.1,79.2,59]);assert.equal(calculate(worked,['Commerce']).score,527);});
test('financial-only coverage follows PDF and is not renormalized',()=>{assert.equal(calculate({Financial:50}).score,470);assert.equal(calculate({Financial:-50}).score,335);});
test('bands match every boundary',()=>{for(const [s,b] of [[100,'Critical'],[349,'Critical'],[350,'Grow'],[549,'Grow'],[550,'Fair'],[699,'Fair'],[700,'Excellent'],[849,'Excellent'],[850,'Elite'],[1000,'Elite']] as const)assert.equal(band(s),b);});
test('sample post/order conversion is transparent and counts overlaps once',()=>{const r=fromInputs(exampleInputs,false);assert.equal(r.cleanPublished,15);assert.equal(r.flagged,5);assert.equal(r.social,25);assert.equal(r.commerce,40);assert.equal(r.orders,50);assert.equal(r.observed,2);assert.equal(r.assumed,0);assert.equal(r.score,428);});
test('payment channel does not change score',()=>{assert.equal(fromInputs({...exampleInputs,cod:50,online:0}).score,fromInputs({...exampleInputs,cod:0,online:50}).score);});
test('zero activity and no assumptions is neutral, no division by zero',()=>{const r=fromInputs(emptyInputs,false);assert.equal(r.score,350);assert.equal(r.social,0);assert.equal(r.commerce,0);assert.equal(r.observed,0);});
test('five assumptions are optional and never described as entered evidence',()=>{assert.equal(fromInputs(emptyInputs,true).assumed,5);assert.equal(fromInputs(emptyInputs,true).observed,0);assert.equal(fromInputs(emptyInputs,false).assumed,0);});
test('invalid counts are rejected rather than silently clamped',()=>{for(const v of [{...emptyInputs,posts:-1},{...emptyInputs,posts:1.5},{...emptyInputs,posts:NaN},{...emptyInputs,cod:Infinity},{...emptyInputs,posts:1,published:2},{...exampleInputs,overlap:4},{...exampleInputs,overlap:0,badContent:20},{...exampleInputs,rejected:51}]){assert.ok(validate(v).length);assert.throws(()=>fromInputs(v));}});
test('every parameter remains within bounds for mixed profiles',()=>{for(let j=0;j<250;j++){const e=Object.fromEntries(platforms.map((p,i)=>[p,Math.sin(i*73+j*19)*80]));const r=calculate(e);assert.ok(r.score>=100&&r.score<=1000);for(const row of r.rows)assert.ok(row.points>=row.min&&row.points<=row.max);}});

// Errors identify each participating field without marking unrelated counts.
test('validation identifies invalid fields and relationship participants',async()=>{
 const {validationIssues}=await import('../src/app/scoring/score-engine.ts');
 assert.deepEqual(validationIssues({...emptyInputs,cod:-1})[0].fields,['cod']);
 assert.deepEqual(validationIssues({...emptyInputs,posts:2,published:3})[0].fields,['published','restricted','posts']);
 assert.deepEqual(validationIssues({...emptyInputs,cod:2,online:1,rejected:4})[0].fields,['rejected','cod','online']);
 assert.deepEqual(validationIssues({...exampleInputs}),[]);
});
