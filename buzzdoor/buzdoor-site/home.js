new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){track('ViewContent');o.disconnect()}},{threshold:.2}).observe($('demo'));
const vids=document.querySelectorAll('video');vids.forEach(v=>v.onplay=()=>vids.forEach(o=>o!==v&&o.pause()));
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');seen.unobserve(e.target)}}));
document.querySelectorAll('main .in>*,.grid>div').forEach(el=>{el.classList.add('reveal');seen.observe(el)});
