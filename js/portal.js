(()=>{
 const lang=document.documentElement.lang
 const dest=document.body.dataset.default
 try{
  if(dest!==undefined){
   const last=localStorage.getItem('zl-lang')
   if(last==='en'||last==='uk'){location.replace(new URL(dest+last+'/'+location.hash,document.baseURI));return}
  }else localStorage.setItem('zl-lang',lang)
 }catch{}
 function openSection(){
  const target=document.getElementById(location.hash.slice(1))
  if(target?.hasAttribute('data-club-route')){location.replace(target.href);return}
  if(target?.tagName==='DETAILS'){target.open=true;target.scrollIntoView()}
 }
 addEventListener('hashchange',openSection)
 document.querySelectorAll('.lead a').forEach(a=>a.addEventListener('click',()=>{if(a.hash===location.hash)openSection()}))
 openSection()
})()
