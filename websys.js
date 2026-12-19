(function(){
  var form=document.getElementById('contactForm'),thanks=document.getElementById('thanks'),err=document.getElementById('err');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var ok=document.getElementById('name').value.trim()&&document.getElementById('message').value.trim()&&/^\S+@\S+\.\S+$/.test(document.getElementById('email').value.trim());
    err.style.display=ok?'none':'block';
    if(!ok)return;
    form.style.display='none';thanks.classList.add('show');
  });
  document.getElementById('again').addEventListener('click',function(){
    form.reset();form.style.display='';thanks.classList.remove('show');
  });
  var links=document.querySelectorAll('nav a'),ids=['home','about','contact'];
  function spy(){
    var y=window.scrollY+120,cur=0;
    ids.forEach(function(id,i){var el=document.getElementById(id);if(el&&el.offsetTop<=y)cur=i;});
    links.forEach(function(a,i){a.classList.toggle('active',i===cur);});
  }
  window.addEventListener('scroll',spy,{passive:true});spy();
})();