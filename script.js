(function(){
  const sidebar=document.getElementById('sidebar');
  const toggle=document.getElementById('mobileToggle');
  const backdrop=document.getElementById('sidebarBackdrop');
  const current=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  document.querySelectorAll('.nav a').forEach(a=>{
    const href=(a.getAttribute('href')||'').toLowerCase();
    if(href===current) a.classList.add('active');
  });
  function close(){ if(sidebar) sidebar.classList.remove('open'); if(backdrop) backdrop.classList.remove('show'); }
  if(toggle) toggle.addEventListener('click',()=>{sidebar.classList.toggle('open'); backdrop.classList.toggle('show');});
  if(backdrop) backdrop.addEventListener('click',close);
  window.addEventListener('resize',()=>{if(window.innerWidth>920) close();});

  const topbar=document.querySelector('.topbar');
  if(topbar){
    const logout=document.createElement('button');
    logout.type='button';
    logout.className='logout-btn';
    logout.textContent='Logout';
    logout.addEventListener('click',()=>{
      sessionStorage.removeItem('elembur_doc_authenticated');
      location.replace('login.html');
    });
    topbar.appendChild(logout);
  }
})();
