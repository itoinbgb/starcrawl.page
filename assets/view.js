const box=document.querySelector('dialog');
if(box && box.showModal){
 const full=box.querySelector('img');
 document.querySelectorAll('.shots a').forEach(a=>a.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();full.src=a.href;full.alt=a.querySelector('img').alt;box.showModal();
 });
 box.onclick=()=>box.close();
}
