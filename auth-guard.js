(function(){
  const KEY='elembur_doc_authenticated';
  const current=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  if(current==='login.html') return;
  if(sessionStorage.getItem(KEY)==='1'){
    document.documentElement.classList.remove('auth-pending');
    return;
  }
  const next=encodeURIComponent(current + location.search + location.hash);
  location.replace('login.html?next='+next);
})();
