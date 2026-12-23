(function(){
  var url='https://massimilianomaura.it/reset';
  var msg='Sto facendo il Basta Scuse RE-SET 2027 di Massimiliano Maura: un workbook gratuito per chiudere il 2026 e progettare il 2027, con 4 sessioni live su Zoom. Lo facciamo insieme? ';
  var ico={
    link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
    wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.7 15l-1.3 5 5.1-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg>',
    fb:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6c0-.9.6-1.1 1-1.1h2.6V1h-3.6C10 1 9.3 3.9 9.3 5.8V8H7v4h2.3v11H14V12h3.1l.4-4z"/></svg>',
    mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'
  };
  var html='<button type="button" data-copy>'+ico.link+'Copia il link</button>'+
    '<a href="https://wa.me/?text='+encodeURIComponent(msg+url)+'" target="_blank" rel="noopener">'+ico.wa+'WhatsApp</a>'+
    '<a href="https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url)+'" target="_blank" rel="noopener">'+ico.fb+'Facebook</a>'+
    '<a href="mailto:?subject='+encodeURIComponent('Facciamo il RE-SET 2027 insieme?')+'&body='+encodeURIComponent(msg+url)+'">'+ico.mail+'Email</a>';
  document.querySelectorAll('[data-share]').forEach(function(el){el.innerHTML=html});
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-copy]'); if(!b) return;
    var t=document.getElementById('toast');
    function ok(){if(t){t.classList.add('on');setTimeout(function(){t.classList.remove('on')},1800)}}
    if(navigator.clipboard){navigator.clipboard.writeText(url).then(ok,ok)}else{var i=document.createElement('input');i.value=url;document.body.appendChild(i);i.select();try{document.execCommand('copy')}catch(_){}i.remove();ok()}
  });
})();
