import {mkdirSync,writeFileSync} from 'node:fs';

const out=new URL('../assets/illustrations/tavi/',import.meta.url);
mkdirSync(out,{recursive:true});
const colors={green:'#18543c',greenSoft:'#e5f0e8',leaf:'#7eaa73',leafLight:'#c7dfcb',gold:'#ebc36b',goldLight:'#fff1d1',cream:'#f8f8f3',ink:'#17251e',muted:'#526158',skin:'#d98c56',skinLight:'#f1b37a',hair:'#302821',wood:'#a86c3b',tomato:'#cc5a42'};
const landscape=`<path d="M0 166c56-32 112-29 159-7 60 29 112-14 221-8v79H0z" fill="${colors.leafLight}"/><path d="M0 193c70-41 120-4 178-8 72-5 125-47 202-27v72H0z" fill="${colors.leaf}"/><path d="M0 221c60-27 115-17 168 0 64 20 122-24 212-34v43H0z" fill="${colors.green}"/><circle cx="324" cy="45" r="23" fill="${colors.gold}"/><path d="M0 222h380" stroke="${colors.green}" stroke-width="3"/>`;
const tavi=`<g id="tavi-character" stroke-linecap="round" stroke-linejoin="round">
  <path d="M213 138c-20 2-40 12-50 33l-19 56h129l-14-56c-5-18-24-31-46-33z" fill="${colors.cream}"/>
  <path d="M187 150c-19 4-28 17-31 39l-8 29c-2 9 9 13 14 5l20-33 16-25zM248 151c20 2 31 16 38 35l11 25c4 9-7 15-14 7l-24-26-20-19z" fill="${colors.green}"/>
  <path d="M202 134h43l10 31-26 17-29-17z" fill="${colors.skinLight}"/>
  <path d="M176 166c18-11 31-12 41-10l11 42 12-42c13-2 24 2 37 11l-10 61h-77z" fill="${colors.green}"/>
  <path d="M209 168h38l6 48h-49z" fill="#28674b"/>
  <path d="M214 183h27M216 190h23" stroke="${colors.gold}" stroke-width="3"/>
  <path d="M193 77c4-25 57-31 69-1l-5 46c-5 18-19 28-34 28-17 0-31-12-34-30z" fill="${colors.skinLight}"/>
  <path d="M190 92c-9-23 2-45 21-49 3-12 21-17 31-9 17-4 30 12 28 28l-2 28c-6-3-9-12-12-19-10 5-23 7-40 3-5 11-13 18-26 18z" fill="${colors.hair}"/>
  <path d="M183 65c9-26 44-40 74-30 17 6 24 14 29 30-31 7-72 8-103 0z" fill="${colors.gold}" stroke="${colors.wood}" stroke-width="3"/>
  <path d="M176 68c28 12 82 11 118-1-4 10-15 17-27 18-24 4-53 4-75-2-8-2-13-7-16-15z" fill="#d6a64d" stroke="${colors.wood}" stroke-width="3"/>
  <path d="M216 107c4-3 8-3 12 0M242 107c4-3 8-3 12 0" fill="none" stroke="${colors.hair}" stroke-width="3"/>
  <ellipse cx="223" cy="115" rx="2.8" ry="4" fill="${colors.ink}"/><ellipse cx="250" cy="115" rx="2.8" ry="4" fill="${colors.ink}"/>
  <path d="M227 130c7 8 18 8 24 0" fill="none" stroke="${colors.hair}" stroke-width="3"/>
  <path d="M224 33c0-8-7-13-12-17m14 16c8-8 15-9 20-9" fill="none" stroke="${colors.green}" stroke-width="4"/>
  <path d="M208 16c1-10 11-13 17-6-2 7-9 10-17 6zm19 7c5-9 15-9 19-2-5 7-12 8-19 2z" fill="${colors.leaf}"/>
  <circle cx="153" cy="218" r="5" fill="${colors.gold}"/><circle cx="294" cy="218" r="5" fill="${colors.gold}"/>
</g>`;
const scenes={
  'tavi-welcome':{
    title:'Tavi welcomes you to AgriConnect',
    scene:`${landscape}<path d="M30 208h95v25H30z" fill="${colors.wood}"/><path d="M38 195h21v15H38zm31-3h22v18H69z" fill="${colors.tomato}"/><path d="M48 192c3-9 13-9 16 0m16-8c3-9 13-9 16 0" fill="none" stroke="${colors.green}" stroke-width="4"/>`,
    person:tavi
  },
  'tavi-language':{
    title:'Tavi helps choose a language',
    scene:`<path d="M0 165c73-39 130 4 186-7 69-14 124-38 194-13v95H0z" fill="${colors.greenSoft}"/><circle cx="330" cy="40" r="21" fill="${colors.gold}"/><g font-family="sans-serif" font-weight="700" text-anchor="middle"><rect x="24" y="87" width="45" height="45" rx="12" fill="white" stroke="${colors.green}" stroke-width="2"/><text x="46" y="116" font-size="21" fill="${colors.green}">En</text><rect x="76" y="102" width="45" height="45" rx="12" fill="${colors.goldLight}" stroke="${colors.gold}" stroke-width="2"/><text x="98" y="132" font-size="23" fill="${colors.green}">அ</text><rect x="128" y="87" width="45" height="45" rx="12" fill="white" stroke="${colors.green}" stroke-width="2"/><text x="150" y="117" font-size="23" fill="${colors.green}">अ</text></g>`,
    person:tavi
  },
  'tavi-buyer':{
    title:'Tavi explores produce as a Buyer',
    scene:`${landscape}<path d="M27 174h103l-10 55H40z" fill="${colors.wood}"/><path d="M35 168h92v10H35z" fill="#c4874d"/><circle cx="52" cy="165" r="13" fill="${colors.tomato}"/><circle cx="78" cy="161" r="14" fill="${colors.gold}"/><circle cx="103" cy="165" r="13" fill="${colors.leaf}"/><path d="M51 150c4-6 9-6 12 0m15-5c4-6 9-6 13 0m10 4c4-6 9-6 13 0" fill="none" stroke="${colors.green}" stroke-width="3"/>`,
    person:tavi
  },
  'tavi-grower':{
    title:'Tavi tends a crop as a Grower',
    scene:`${landscape}<path d="M31 212c25-35 44-36 66 0M53 218c10-37 18-53 32-68m-25 24-17-13m23 2 20-15" fill="none" stroke="${colors.green}" stroke-width="5"/><path d="M28 220h95v15H28z" fill="${colors.wood}"/><path d="M47 215c-4-13 7-21 13-13 8-10 19 1 14 13m13 0c-4-13 7-21 13-13 8-10 19 1 14 13" fill="${colors.leaf}"/>`,
    person:tavi
  },
  'tavi-both':{
    title:'Tavi works with both sides of the market',
    scene:`${landscape}<path d="M26 190h84v43H26z" fill="white" stroke="${colors.green}" stroke-width="3"/><path d="M20 191 68 160l48 31" fill="${colors.greenSoft}" stroke="${colors.green}" stroke-width="3"/><path d="M270 190h84v43h-84z" fill="${colors.wood}"/><path d="M264 191h96v-8h-96z" fill="#c4874d"/><path d="M130 182h38m-9-9 10 9-10 9m82 18h-38m9-9-10 9 10 9" fill="none" stroke="${colors.gold}" stroke-width="5"/>`,
    person:tavi
  },
  'tavi-verification-pending':{
    title:'Tavi waits while verification is reviewed',
    scene:`<rect x="28" y="52" width="105" height="130" rx="12" fill="white" stroke="${colors.green}" stroke-width="3"/><path d="M47 78h65m-65 18h52m-52 18h61m-61 18h42" stroke="${colors.leaf}" stroke-width="4" stroke-linecap="round"/><circle cx="113" cy="158" r="25" fill="${colors.goldLight}" stroke="${colors.gold}" stroke-width="3"/><path d="M113 144v15l10 7" stroke="${colors.wood}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    person:tavi
  },
  'tavi-verification-approved':{
    title:'Tavi celebrates a verified account',
    scene:`<circle cx="86" cy="108" r="52" fill="${colors.greenSoft}"/><path d="m60 109 18 18 35-39" fill="none" stroke="${colors.green}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 211h104" stroke="${colors.wood}" stroke-width="8" stroke-linecap="round"/><path d="M78 205c0-31-3-50-20-65m20 46c11-27 23-40 42-47" stroke="${colors.green}" stroke-width="5" fill="none"/><path d="M58 139c-3-20 17-26 25-12-1 13-11 19-25 12m61-1c6-22 25-22 30-7-8 12-18 15-30 7z" fill="${colors.leaf}"/>`,
    person:tavi
  },
  'tavi-recovery':{
    title:'Tavi helps replace a document',
    scene:`<rect x="25" y="52" width="104" height="128" rx="10" fill="white" stroke="${colors.green}" stroke-width="3"/><path d="M45 78h63m-63 18h50m-50 18h57" stroke="${colors.leaf}" stroke-width="4" stroke-linecap="round"/><path d="M84 160a28 28 0 1 0 3-41m0 0v20m0-20h20" fill="none" stroke="${colors.gold}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
    person:tavi
  },
  'tavi-empty':{
    title:'Tavi checks an empty produce crate',
    scene:`${landscape}<path d="M26 183h115l-11 52H38z" fill="${colors.wood}"/><path d="M22 180h123v10H22z" fill="#c4874d"/><path d="M83 179c-2-17 3-28 12-39m-8 22-16-9m16 1 15-13" fill="none" stroke="${colors.green}" stroke-width="4"/><path d="M73 162c-2-10 7-16 14-9 6-10 17-3 16 6-8 6-19 7-30 3" fill="${colors.leaf}"/>`,
    person:tavi
  }
};
for(const [id,{title,scene,person}] of Object.entries(scenes)){
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 240" role="img" aria-labelledby="title" fill="none"><title id="title">${title}</title>${scene}${person}</svg>\n`;
  writeFileSync(new URL(id+'.svg',out),svg);
}
const manifest={version:1,style:'Harvest Ledger editorial vector; Forest Green, Harvest Gold, warm skin, cream shirt; one consistent Tavi character model.',sourceReference:'User-provided original Tavi mascot concepts in Files.zip (visual reference only). Each output is a vector illustration; no source raster is presented as vector.',assets:Object.keys(scenes).map((id,index)=>({id:`ILL-${String(index+1).padStart(2,'0')}`,file:id+'.svg',title:scenes[id].title,format:'SVG',editableVector:true,usage:id.replace('tavi-','')})),components:[{name:'TaviSceneGraphic',assetIds:['ILL-01','ILL-02','ILL-03','ILL-04','ILL-05','ILL-06','ILL-07','ILL-08','ILL-09'],html:'img.tavi-illustration',penpot:'Pending live Penpot connection; no shared component was created.'},{name:'RolePreferenceChoice',assetIds:['ILL-03','ILL-04','ILL-05'],html:'[role=radio][data-goal]',penpot:'Pending live Penpot connection.'},{name:'IllustratedEmptyState',assetIds:['ILL-09'],html:'.trade-empty-illustration',penpot:'Pending live Penpot connection.'}]};
writeFileSync(new URL('manifest.json',out),JSON.stringify(manifest,null,2)+'\n');
console.log(`Wrote ${Object.keys(scenes).length} Tavi SVG illustrations and an asset manifest.`);
