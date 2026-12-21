(()=>{const root=document.documentElement;
try{root.dataset.theme=localStorage.getItem('pg35.theme')==='dark'?'dark':'light'}catch{root.dataset.theme='light'}
document.addEventListener('DOMContentLoaded',()=>{
const btn=document.getElementById('theme35');
function display(){
 const dark=root.dataset.theme==='dark';
 btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+(dark?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>':'<path d="M20.9 13A9 9 0 0 1 11 3a9 9 0 1 0 9.9 10Z"/>')+'</svg>'+(dark?'Modo claro':'Modo oscuro');
 btn.title='Cambiar toda la presentación a '+btn.textContent.toLowerCase()
}
btn.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';display();try{localStorage.setItem('pg35.theme',root.dataset.theme)}catch{}};display()
})})()