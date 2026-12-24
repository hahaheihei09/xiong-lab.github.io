(() => {
const hero = document.querySelector('.video-hero'), header = document.querySelector('.page-header');
if (!hero) return;
const updateHeader = () => header?.classList.toggle('solid', window.scrollY > 20);
updateHeader(); window.addEventListener('scroll', updateHeader, {passive:true});
const video=hero.querySelector('video'), toggle=hero.querySelector('.video-toggle');
if (!video) return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let userPaused=false;
const update=()=>{toggle.textContent=video.paused?toggle.dataset.play:toggle.dataset.pause;};
video.addEventListener('playing',()=>{video.classList.add('is-playing');hero.classList.add('video-ready');toggle.hidden=false;update();});
video.addEventListener('pause',update);
video.addEventListener('error',()=>{video.classList.remove('is-playing');hero.classList.remove('video-ready');toggle.hidden=true;});
toggle.addEventListener('click',()=>{userPaused=!video.paused;if(userPaused){video.pause();}else{video.play().catch(()=>{});}});
if(!reduce.matches){
video.src=matchMedia('(max-width: 600px)').matches ? video.dataset.mobileSrc : video.dataset.src;video.muted=true;video.play().catch(()=>{video.classList.remove('is-playing');hero.classList.remove('video-ready');});
new IntersectionObserver(entries=>{if(entries[0].isIntersecting){if(!userPaused)video.play().catch(()=>{});}else video.pause();},{threshold:.12}).observe(hero);
}
})();
