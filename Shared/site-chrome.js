/* Shared header + footer behaviour, loaded by all 5 pages. */
(function(){
  /* header: hides on scroll down, returns on scroll up; faded backdrop once the page has scrolled */
  var nav = document.querySelector('header.nav');
  if (nav){
    var lastY = window.scrollY;
    var upd = function(){
      var y = window.scrollY;
      nav.classList.toggle('scrolled', y > 8);
      if (y <= nav.offsetHeight || nav.querySelector('.mobile-menu.is-open')){ nav.classList.remove('nav--hidden'); }
      else if (Math.abs(y - lastY) < 6){ return; } /* ignore jitter, keep accumulating */
      else { nav.classList.toggle('nav--hidden', y > lastY); }
      lastY = y;
    };
    window.addEventListener('scroll', upd, { passive:true }); upd();
  }

  /* header: mobile hamburger menu */
  var btn = document.getElementById('navHamburger'), menu = document.getElementById('mobileMenu');
  if (btn && menu){
    var close = function(){ btn.classList.remove('is-open'); menu.classList.remove('is-open'); btn.setAttribute('aria-expanded','false'); };
    var open  = function(){ btn.classList.add('is-open'); menu.classList.add('is-open'); btn.setAttribute('aria-expanded','true'); };
    btn.addEventListener('click', function(e){ e.stopPropagation(); menu.classList.contains('is-open') ? close() : open(); });
    menu.addEventListener('click', function(e){ if (e.target.closest('a')) close(); });
    document.addEventListener('click', function(e){
      if (menu.classList.contains('is-open') && !menu.contains(e.target) && e.target !== btn && !btn.contains(e.target)) close();
    });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') close(); });
    window.addEventListener('resize', function(){ if (window.innerWidth > 620) close(); });
  }

  /* footer: click the email to copy it */
  var chip = document.querySelector('.sf-email');
  if (chip){
    var t = null;
    chip.addEventListener('click', function(){
      var email = chip.getAttribute('data-email') || '';
      var done = function(){ chip.classList.add('copied'); clearTimeout(t); t = setTimeout(function(){ chip.classList.remove('copied'); }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(email).then(done, done); }
      else {
        var ta = document.createElement('textarea'); ta.value = email; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); try{ document.execCommand('copy'); }catch(e){} document.body.removeChild(ta); done();
      }
    });
  }

  /* footer: stretch the name to the exact width of the content above it, and rise in when reached */
  var wall = document.querySelector('.site-footer .sf-name'), name = wall && wall.querySelector('span');
  if (name){
    var fit = function(){ name.style.fontSize = '100px'; if (name.offsetWidth) name.style.fontSize = (100 * wall.clientWidth / name.offsetWidth) + 'px'; };
    fit(); window.addEventListener('resize', fit); window.addEventListener('load', fit);
    if (document.fonts){ document.fonts.ready.then(fit); document.fonts.addEventListener('loadingdone', fit); }
    if ('IntersectionObserver' in window){
      wall.classList.add('sf-armed');
      var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting){ wall.classList.add('is-in'); io.disconnect(); } }); }, { threshold:.2 });
      io.observe(wall);
    }
  }
})();
