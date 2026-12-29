/**
 * Тихая заводь: мобильное меню и календарь клёва.
 */
( function () {
	'use strict';

	var toggle = document.querySelector( '.nav-toggle' );
	var nav = document.getElementById( 'primary-nav' );
	if ( toggle && nav ) {
		toggle.addEventListener( 'click', function () {
			var open = toggle.getAttribute( 'aria-expanded' ) !== 'true';
			toggle.setAttribute( 'aria-expanded', String( open ) );
			nav.classList.toggle( 'is-open', open );
		} );
	}

	document.querySelectorAll( '[data-bite]' ).forEach( function ( bite ) {
		var tabs = Array.prototype.slice.call( bite.querySelectorAll( '[role="tab"]' ) );

		function select( tab ) {
			tabs.forEach( function ( t ) {
				var active = t === tab;
				t.setAttribute( 'aria-selected', String( active ) );
				t.tabIndex = active ? 0 : -1;
				document.getElementById( t.getAttribute( 'aria-controls' ) ).hidden = ! active;
			} );
		}

		tabs.forEach( function ( tab, i ) {
			tab.addEventListener( 'click', function () {
				select( tab );
			} );
			tab.addEventListener( 'keydown', function ( e ) {
				var next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[ e.key ];
				if ( next === undefined ) {
					return;
				}
				e.preventDefault();
				var target = tabs[ ( next + tabs.length ) % tabs.length ];
				select( target );
				target.focus();
			} );
		} );
	} );
}() );

/* Fishhouse — река */
(()=>{
 const hero=document.querySelector('.home .hero');
 if(!hero)return;
 const q=s=>document.querySelector(s);
 const text=(s,t)=>{const el=q(s);if(el)el.textContent=t};
 text('.hero__eyebrow','Сообщество рыболовов');
 text('.hero__text','Ведите дневник рыбалок, следите за клёвом и помогайте сохранять реки чистыми.');
 text('#helpthefish .promo__title','Где реке нужна помощь');
 text('#rybuchet .promo__title','Каждый улов — своя история');
 text('#game .promo__title','Легенда реки');
 const bar=document.createElement('nav');
 bar.className='river-nav';bar.setAttribute('aria-label','Разделы главной страницы');
 for(const [id,title] of [['helpthefish','Карта водоёмов'],['rybuchet','Дневник рыбалок'],['game','Игра']]){
   const section=document.getElementById(id);
   if(!section)continue;
   const a=document.createElement('a');a.href='#'+id;
   const n=document.createElement('span');n.textContent='0'+(bar.childElementCount+1);
   a.append(n,title);bar.append(a);
 }
 hero.append(bar);
 const nav=q('.primary-nav'),toggle=q('.nav-toggle');
 function close(){if(nav&&toggle){nav.classList.remove('is-open');toggle.setAttribute('aria-expanded','false')}}
 nav?.addEventListener('click',e=>{if(e.target.closest('a'))close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let last=0;
 hero.addEventListener('pointermove',e=>{
   if(motion.matches||e.pointerType!=='mouse'||e.timeStamp-last<175||e.target.closest('a'))return;
   const box=hero.getBoundingClientRect(),y=e.clientY-box.top;
   if(y<box.height*.68)return;
   last=e.timeStamp;
   const ring=document.createElement('i');ring.className='river-ring';
   ring.style.left=e.clientX-box.left+'px';ring.style.top=y+'px';hero.append(ring);
   setTimeout(()=>ring.remove(),1700);
 });
})();
