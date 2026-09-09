(function(){
  const KEY='elembur_doc_authenticated';
  const EXPECTED_HASH='a53624e376fccfc6a8cc1a6afd4c008d9b328d9c14645f4a3f1c93b48c642a24';
  const form=document.getElementById('loginForm');
  const input=document.getElementById('password');
  const error=document.getElementById('loginError');
  const button=document.getElementById('loginButton');

  async function sha256(value){
    const bytes=new TextEncoder().encode(value);
    const digest=await crypto.subtle.digest('SHA-256',bytes);
    return Array.from(new Uint8Array(digest)).map(b=>b.toString(16).padStart(2,'0')).join('');
  }
  function destination(){
    const params=new URLSearchParams(location.search);
    const next=params.get('next')||'index.html';
    // Only allow local HTML targets.
    return /^[a-z0-9._-]+\.html(?:[?#].*)?$/i.test(next)?next:'index.html';
  }
  if(sessionStorage.getItem(KEY)==='1'){ location.replace(destination()); return; }
  form.addEventListener('submit',async function(e){
    e.preventDefault();
    error.textContent='';
    button.disabled=true;
    button.textContent='Memeriksa...';
    try{
      const entered=await sha256(input.value);
      if(entered===EXPECTED_HASH){
        sessionStorage.setItem(KEY,'1');
        location.replace(destination());
      } else {
        error.textContent='Password tidak sesuai. Silakan coba kembali.';
        input.select();
      }
    }catch(err){
      error.textContent='Login tidak dapat diproses pada browser ini.';
    }finally{
      button.disabled=false;
      button.textContent='Masuk';
    }
  });
  input.focus();
})();
