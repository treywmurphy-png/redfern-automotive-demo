(function(){
var SMS='sms:+12706992369';
/* mobile menu */
var b=document.querySelector('.burger'),m=document.querySelector('.mnav');
if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
/* reveal */
var els=document.querySelectorAll('.rv');
if(/[?&]static/.test(location.search)){els.forEach(function(e){e.classList.add('in')})}else if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.classList.add('in')})}
/* towing line is 24/7; badge is static */
/* service chip nav highlight */
var cn=document.querySelectorAll('.chipnav a');
if(cn.length&&'IntersectionObserver' in window){var map={};cn.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){cn.forEach(function(a){a.classList.remove('on')});var a=map[e.target.id];if(a){a.classList.add('on');a.scrollIntoView({block:'nearest',inline:'center'})}}})},{rootMargin:'-35% 0px -55% 0px'});document.querySelectorAll('.svc[id]').forEach(function(s){so.observe(s)})}
/* request form -> sms */
var f=document.getElementById('req');
if(f){f.addEventListener('submit',function(ev){ev.preventDefault();
var g=function(id){var e=document.getElementById(id);return e?e.value.trim():''};
var L=['Redfern Automotive service request',''];
if(g('f-name'))L.push('Name: '+g('f-name'));
if(g('f-phone'))L.push('Phone: '+g('f-phone'));
var v=[g('f-year'),g('f-make')].filter(Boolean).join(' ');if(v)L.push('Vehicle: '+v);
if(g('f-svc'))L.push('Service: '+g('f-svc'));
if(g('f-msg'))L.push('Details: '+g('f-msg'));
var body=L.join('\n'),url=SMS+'?&body='+encodeURIComponent(body);
var fb=document.getElementById('fb');fb.classList.add('show');
fb.querySelector('.go').setAttribute('href',url);
fb.querySelector('.copy').onclick=function(e){e.preventDefault();if(navigator.clipboard){navigator.clipboard.writeText(body).then(function(){e.target.textContent='Copied \u2713'})}};
window.location.href=url;});}
})();
