// Parameter weights and many-to-many matrix: supplied Digital Trust Score v1.2, §§3.2–4.5.
// Per-post/order point conversion below is an explicit demo assumption, not a PDF rule.
export const platforms = ['Influencer','Hire And Rental','Employee Verification','Communication','Social Media','Entertainment','Commerce','Search & Discovery','Education','Productivity','Gaming','Developer & Infra','Publishing & Media','Tenders & Auctions','Procurement','Cybercrime','Financial','Immigration'] as const;
export type Platform = typeof platforms[number];
export type Evidence = Partial<Record<Platform, number>>;
export const parameters = [
 {id:'P1',name:'Payment & Financial Conduct',weight:25,links:[['Financial',.60],['Commerce',.15],['Hire And Rental',.15],['Tenders & Auctions',.10]]},
 {id:'P2',name:'E-commerce Trust Index',weight:15,links:[['Commerce',.50],['Procurement',.15],['Hire And Rental',.15],['Tenders & Auctions',.10],['Search & Discovery',.10]]},
 {id:'P3',name:'Social Media Conduct',weight:12,links:[['Social Media',.40],['Communication',.20],['Influencer',.20],['Entertainment',.10],['Publishing & Media',.10]]},
 {id:'P4',name:'Gig Economy Performance',weight:13,links:[['Employee Verification',.30],['Hire And Rental',.25],['Influencer',.15],['Productivity',.10],['Developer & Infra',.10],['Immigration',.10]]},
 {id:'P5',name:'Digital Learning Commitment',weight:10,links:[['Education',.55],['Productivity',.15],['Developer & Infra',.15],['Search & Discovery',.10],['Publishing & Media',.05]]},
 {id:'P6',name:'Cybersecurity Hygiene',weight:15,links:[['Cybercrime',.45],['Developer & Infra',.20],['Communication',.15],['Employee Verification',.10],['Gaming',.10]]},
 {id:'P7',name:'Platform Responsiveness',weight:10,links:[['Communication',.25],['Immigration',.20],['Procurement',.20],['Tenders & Auctions',.15],['Productivity',.10],['Gaming',.05],['Entertainment',.05]]}
] as const;
export const demoAssumptions: Evidence = {'Financial':20,'Employee Verification':25,'Education':25,'Cybercrime':20,'Communication':15};
export interface Inputs {posts:number;published:number;restricted:number;badContent:number;overlap:number;cod:number;online:number;rejected:number}
export const exampleInputs: Inputs = {posts:20,published:16,restricted:4,badContent:3,overlap:2,cod:20,online:30,rejected:5};
export const emptyInputs: Inputs = {posts:0,published:0,restricted:0,badContent:0,overlap:0,cod:0,online:0,rejected:0};
export interface ValidationIssue {message:string;fields:(keyof Inputs)[]}
export function validationIssues(v:Inputs):ValidationIssue[]{
 const invalid=(Object.keys(emptyInputs) as (keyof Inputs)[]).filter(key=>!Number.isSafeInteger(v[key])||v[key]<0||v[key]>1000000);
 if(invalid.length)return [{message:'Enter whole numbers from 0 to 1,000,000 in every field.',fields:invalid}];
 const issues:ValidationIssue[]=[];
 const add=(message:string,fields:(keyof Inputs)[])=>issues.push({message,fields});
 if(v.published+v.restricted>v.posts)add('Published + restricted posts cannot exceed posts made.',['published','restricted','posts']);
 if(v.badContent>v.published+v.restricted)add('Bad-content posts must be within published or restricted posts.',['badContent','published','restricted']);
 if(v.overlap>Math.min(v.restricted,v.badContent))add('Overlap cannot exceed either restricted posts or bad-content posts.',['overlap','restricted','badContent']);
 if(v.badContent-v.overlap>v.published)add('Bad-content posts outside restrictions cannot exceed published posts.',['badContent','overlap','published']);
 if(v.rejected>v.cod+v.online)add('Rejected orders cannot exceed COD + online orders.',['rejected','cod','online']);
 return issues;
}
export function validate(v:Inputs):string[]{return validationIssues(v).map(issue=>issue.message);}
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));
export const round2=(n:number)=>Math.round((n+Number.EPSILON)*100)/100;
export function band(score:number) {return score<350?'Critical':score<550?'Grow':score<700?'Fair':score<850?'Excellent':'Elite';}
export function calculate(evidence: Evidence, fraud: readonly Platform[] = []) {
 const rows=parameters.map(p=>{
  const min=p.weight,max=p.weight*10;
  const contributions=p.links.map(([platform,weight])=>{
   let b=evidence[platform]??0;
   if(!Number.isFinite(b)) throw new Error('Behaviour points must be finite.');
   b=clamp(b,-50,50);if(fraud.includes(platform))b=Math.min(b,-40);
   const room=b>=0?max-50:50-min;
   return {platform,weight,behaviour:b,delta:round2(weight*(b/50)*room)};
  });
  // Preserve the source's two-decimal intermediate parameter values.
  const points=round2(clamp(50+contributions.reduce((sum,c)=>sum+c.delta,0),min,max));
  return {...p,min,max,points,delta:round2(points-50),contributions};
 });
 const raw=round2(rows.reduce((sum,p)=>sum+p.points,0)),score=Math.round(raw);
 return {rows,raw,score,band:band(score)};
}
export function fromInputs(v:Inputs,useAssumptions=true){
 const errors=validate(v);if(errors.length)throw new Error(errors.join(' '));
 const cleanPublished=v.published-(v.badContent-v.overlap),flagged=v.restricted+v.badContent-v.overlap;
 const orders=v.cod+v.online,completed=orders-v.rejected;
 const social=v.posts?clamp(50*(cleanPublished-flagged)/v.posts,-50,50):0;
 const commerce=orders?clamp(50*(completed-v.rejected)/orders,-50,50):0;
 const evidence:Evidence=useAssumptions?{...demoAssumptions}:{};
 if(v.posts)evidence['Social Media']=social;
 if(orders)evidence['Commerce']=commerce;
 return {...calculate(evidence),social:round2(social),commerce:round2(commerce),cleanPublished,flagged,orders,completed,pending:v.posts-v.published-v.restricted,rejected:v.rejected,observed:Number(v.posts>0)+Number(orders>0),assumed:useAssumptions?5:0,evidence};
}
