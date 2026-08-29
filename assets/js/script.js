const menu=document.getElementById('menuToggle');
const links=document.getElementById('navLinks');
const theme=document.getElementById('themeToggle');
const year=document.getElementById('year');
menu?.addEventListener('click',()=>links.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));
if(localStorage.getItem('portfolio-theme')==='dark') document.body.classList.add('dark-mode');
theme?.addEventListener('click',()=>{document.body.classList.toggle('dark-mode');localStorage.setItem('portfolio-theme',document.body.classList.contains('dark-mode')?'dark':'light')});
year.textContent=new Date().getFullYear();
