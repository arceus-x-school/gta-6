const v=document.getElementById('v');
v.play().catch(()=>{
 v.muted=true;
 v.play().catch(console.error);
});
v.addEventListener('ended',()=>v.pause());
