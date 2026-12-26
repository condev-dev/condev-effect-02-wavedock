(()=>{
const HTML="<nav class=\"wd-dock\" aria-label=\"macOS Wave Dock\">\n  <button class=\"wd-item\" data-name=\"Finder\" data-on style=\"--c1:#56c6ff;--c2:#1168f5\">\n   <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M9 9v2m6-2v2M12 6c-1 2.8-1 5.2 0 7h1.4M8 15.5c2.4 1.8 5.6 1.8 8 0\"/></svg>\n  </button>\n  <button class=\"wd-item\" data-name=\"Safari\" style=\"--c1:#42e0ff;--c2:#0074ff\">\n   <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.7\"><circle cx=\"12\" cy=\"12\" r=\"8\"/><path fill=\"#fff\" d=\"M10.4 10.4 16 8l-2.4 5.6L8 16z\"/></svg>\n  </button>\n  <button class=\"wd-item\" data-name=\"VS Code\" data-on style=\"--c1:#8B5CF6;--c2:#A78BFA\">\n   <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m8 8-4 4 4 4m8-8 4 4-4 4m-2-10-4 12\"/></svg>\n  </button>\n  <button class=\"wd-item\" data-name=\"Terminal\" style=\"--c1:#31364a;--c2:#12141e\">\n   <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#A78BFA\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m6 8 4 4-4 4m6 0h6\"/></svg>\n  </button>\n  <button class=\"wd-item\" data-name=\"Figma\" data-on style=\"--c1:#33284f;--c2:#151222\">\n   <svg viewBox=\"0 0 24 24\"><rect x=\"7\" y=\"4\" width=\"5\" height=\"5\" rx=\"2.5\" fill=\"#ff7262\"/><rect x=\"12\" y=\"4\" width=\"5\" height=\"5\" rx=\"2.5\" fill=\"#f24e1e\"/><rect x=\"7\" y=\"9\" width=\"5\" height=\"5\" rx=\"2.5\" fill=\"#a259ff\"/><circle cx=\"14.5\" cy=\"11.5\" r=\"2.5\" fill=\"#1abcfe\"/><path d=\"M7 16.5A2.5 2.5 0 0 1 9.5 14H12v2.5a2.5 2.5 0 1 1-5 0Z\" fill=\"#0acf83\"/></svg>\n  </button>\n  <button class=\"wd-item\" data-name=\"Music\" data-on style=\"--c1:#ff6f8e;--c2:#d92350\">\n   <svg viewBox=\"0 0 24 24\" fill=\"#fff\"><path d=\"M10 17.5a2.5 2.5 0 1 1-1.5-2.3V8l9-2v8.5a2.5 2.5 0 1 1-1.5-2.3V8.6l-6 1.3z\"/></svg>\n  </button>\n  <button class=\"wd-item\" data-name=\"Settings\" style=\"--c1:#9aa4b8;--c2:#474f61\">\n   <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.9\"><circle cx=\"12\" cy=\"12\" r=\"3.2\"/><path d=\"M12 4v2.2m0 11.6V20M4 12h2.2m11.6 0H20M6.3 6.3l1.6 1.6m8.2 8.2 1.6 1.6m0-11.4-1.6 1.6m-8.2 8.2-1.6 1.6\"/></svg>\n  </button>\n </nav>";
const init=()=>{
 let host=document.querySelector('[data-wave-dock]');
 if(!host){host=document.createElement('div');host.style.cssText='position:fixed;left:0;right:0;bottom:24px;display:flex;justify-content:center;z-index:999';document.body.append(host)}
 host.innerHTML=HTML;
 const dock=host.querySelector('.wd-dock'),items=[...host.querySelectorAll('.wd-item')];
 const label=document.getElementById('activeApp'),toast=document.getElementById('toast');let tm;
 const move=e=>{
  const dr=dock.getBoundingClientRect();
  dock.style.setProperty('--light-x',((e.clientX-dr.left)/dr.width*100).toFixed(1)+'%');
  dock.style.setProperty('--go','1');
  let best,top=0;
  items.forEach(el=>{const r=el.getBoundingClientRect(),w=Math.exp(-(((e.clientX-r.left-r.width/2)/110)**2));el.style.setProperty('--w',w.toFixed(3));if(w>top){top=w;best=el}});
  if(label&&best)label.textContent=best.dataset.name;
 };
 const reset=()=>{dock.style.setProperty('--go','0');items.forEach(el=>el.style.setProperty('--w','0'))};
 dock.onpointermove=dock.onpointerdown=move;
 dock.onpointerleave=dock.onpointercancel=reset;
 items.forEach(el=>el.onclick=()=>{
  el.dataset.on='';el.classList.remove('hop');void el.offsetWidth;el.classList.add('hop');
  if(toast){toast.textContent='Launched '+el.dataset.name+' ✓';toast.classList.add('show');clearTimeout(tm);tm=setTimeout(()=>toast.classList.remove('show'),1500)}
 });
};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
