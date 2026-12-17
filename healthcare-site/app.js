const menuButton=document.querySelector('.menu-toggle');
const navigation=document.querySelector('.primary-nav');
const themeButton=document.querySelector('.theme-toggle');
const searchForm=document.querySelector('#care-search');
const specialtySelect=document.querySelector('#specialty-select');
const searchFeedback=document.querySelector('#search-feedback');

menuButton?.addEventListener('click',()=>{
 const isOpen=menuButton.getAttribute('aria-expanded')==='true';
 menuButton.setAttribute('aria-expanded',String(!isOpen));
 menuButton.setAttribute('aria-label',isOpen?'Open navigation':'Close navigation');
 navigation?.classList.toggle('is-open',!isOpen);
});
navigation?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
 navigation.classList.remove('is-open');
 menuButton?.setAttribute('aria-expanded','false');
 menuButton?.setAttribute('aria-label','Open navigation');
}));
themeButton?.addEventListener('click',()=>{
 const isDark=document.body.classList.toggle('dark');
 themeButton.setAttribute('aria-label',isDark?'Switch to light appearance':'Switch to dark appearance');
 themeButton.setAttribute('title',isDark?'Switch to light appearance':'Switch to dark appearance');
});
searchForm?.addEventListener('submit',event=>{
 event.preventDefault();
 const specialty=specialtySelect?.value||'all specialties';
 const visit=searchForm.elements.visit.value.toLowerCase();
 searchFeedback.textContent=`Demo experience: showing how a search for ${specialty.toLowerCase()} and ${visit} would begin. No appointment or patient data is submitted.`;
});
document.querySelectorAll('[data-specialty]').forEach(card=>card.addEventListener('click',()=>{
 if(specialtySelect) specialtySelect.value=card.dataset.specialty;
}));
document.querySelector('#year').textContent=new Date().getFullYear();
