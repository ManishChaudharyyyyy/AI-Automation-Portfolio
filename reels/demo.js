const samples = [
  // Fictional inputs. Each pair holds seconds from start and extracted text.
  {id:'R1',creator:'Studio A',niche:'beauty',tags:['lipcare'],views:42800,format:'Talking head',frames:[[0.4,'Same tint. Two finishes.'],[5,'Step two']],speech:[[0.7,'Which side has balm underneath?']]},
  {id:'R2',creator:'Studio B',niche:'beauty',tags:['lipcare','makeup'],views:19400,format:'Movement',frames:[[0,'Watch the colour change']],speech:[]},
  {id:'R3',creator:'Studio C',niche:'beauty',tags:['makeup'],views:8200,format:'Talking head',frames:[],speech:[[1,'Can one shade work three ways?']]},
  {id:'R4',creator:'Studio D',niche:'fitness',tags:['mobility'],views:63000,format:'Movement',frames:[[4,'Too late for the hook']],speech:[[0.3,'Try this before your next run.']]}
]
function shortlist(rows,niche,tag,minViews){
  const seen=new Set()
  const normalize=s=>s.trim().toLowerCase().replace(/^#/,'')
  const opening=pairs=>pairs.filter(([t])=>t>=0 && t<3).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join(' ')
  return rows.filter(r=>{
    if(!r.id || seen.has(r.id) || r.niche!==niche || r.views<minViews ||
       (normalize(tag) && !r.tags.map(normalize).includes(normalize(tag)))) return false
    seen.add(r.id)
    return true
  }).map(r=>({fields:{Reel:r.id,Creator:r.creator,Views:r.views,Format:r.format,
    'On screen':opening(r.frames),'Spoken':opening(r.speech)}}))
}
if(typeof module!=='undefined') module.exports={samples,shortlist}
