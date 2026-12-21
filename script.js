const menuToggle=document.getElementById('menu-toggle');
const nav=document.getElementById('main-nav');
menuToggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));

const filters=[...document.querySelectorAll('.filter')];
const cards=[...document.querySelectorAll('.news-card')];
let activeFilter='all';
filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>b.classList.remove('active'));btn.classList.add('active');activeFilter=btn.dataset.filter;applySearch();}));

const searchModal=document.getElementById('search-modal');
const searchInput=document.getElementById('site-search');
document.getElementById('search-open').addEventListener('click',()=>{searchModal.classList.add('open');searchModal.setAttribute('aria-hidden','false');setTimeout(()=>searchInput.focus(),50);});
function closeSearch(){searchModal.classList.remove('open');searchModal.setAttribute('aria-hidden','true');}
document.getElementById('search-close').addEventListener('click',closeSearch);
searchModal.addEventListener('click',e=>{if(e.target===searchModal)closeSearch();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSearch();});
searchInput.addEventListener('input',applySearch);

function applySearch(){
  const q=(searchInput.value||'').trim().toLocaleLowerCase('uk');
  cards.forEach(card=>{
    const categoryMatch=activeFilter==='all'||card.dataset.category===activeFilter;
    const textMatch=!q||card.innerText.toLocaleLowerCase('uk').includes(q);
    card.classList.toggle('hidden',!(categoryMatch&&textMatch));
  });
}
document.getElementById('load-more').addEventListener('click',()=>showToast('Це демоверсія: нові матеріали з’являться після підключення редакційної системи.'));
document.getElementById('newsletter-form').addEventListener('submit',e=>{e.preventDefault();const email=document.getElementById('email').value;document.getElementById('form-message').textContent=`Дякуємо! ${email} додано до демо-списку підписки.`;e.target.reset();});
function showToast(message){const toast=document.getElementById('toast');toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),3000);}
const date=new Date();document.getElementById('today-date').textContent=new Intl.DateTimeFormat('uk-UA',{day:'numeric',month:'long',year:'numeric'}).format(date).toUpperCase();
