/* Living Fireplace remote and touch controls */
window.installFireplaceControls=function(api){
 const {settings,controls,open,close,fullscreen,diagnostics}=api;
 const button=document.createElement('button');
 button.type='button';button.textContent='⚙';button.setAttribute('aria-label','Åbn indstillinger');
 button.style.cssText='position:fixed;right:3%;bottom:4%;z-index:5;width:48px;height:48px;border-radius:50%;border:1px solid #a68b70;background:#211710bb;color:white;font:25px system-ui;cursor:pointer;transition:opacity .25s';
 document.body.append(button);
 let timer,press=0,held=false;
 function reveal(){button.style.opacity='1';clearTimeout(timer);timer=setTimeout(()=>{if(document.activeElement!==button)button.style.opacity='0'},3500);}
 button.addEventListener('click',open);button.addEventListener('focus',reveal);button.addEventListener('blur',reveal);
 document.addEventListener('pointermove',reveal,{passive:true});reveal();
 document.addEventListener('pointerdown',e=>{if(settings.contains(e.target)||button.contains(e.target))return;press=performance.now();reveal()},{passive:true});
 document.addEventListener('pointercancel',()=>{press=0},{passive:true});
 document.addEventListener('pointerup',e=>{if(settings.contains(e.target)||button.contains(e.target)){press=0;return}if(press&&performance.now()-press>=700)open();else fullscreen();press=0},{passive:true});
 document.addEventListener('contextmenu',e=>e.preventDefault());
 function key(e){const k=e.key||'',c=e.keyCode||e.which;return ['Enter',' ','Select','Accept','OK','DPAD_CENTER'].includes(k)||[13,23,32,66].includes(c)?'select':['Escape','Backspace','BrowserBack','GoBack'].includes(k)||[4,8,27,461,10009].includes(c)?'back':({37:'ArrowLeft',38:'ArrowUp',39:'ArrowRight',40:'ArrowDown'})[c]||k}
 document.addEventListener('keydown',e=>{const k=key(e),arrow=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k);
 if(k==='select'){e.preventDefault();if(e.repeat||held)return;held=true;if(settings.hidden){fullscreen();open()}else if(settings.contains(document.activeElement))document.activeElement.click();return}
 if(!settings.hidden){if(k==='back'){e.preventDefault();close(false)}else if(arrow||k==='Tab'){e.preventDefault();const i=controls.indexOf(document.activeElement),d=k==='ArrowUp'||k==='ArrowLeft'||(k==='Tab'&&e.shiftKey)?-1:1;controls[i<0?0:(i+d+controls.length)%controls.length].focus({preventScroll:true})}return}
 if(arrow||k==='Menu'||k==='ContextMenu'||k.toLowerCase()==='m'){e.preventDefault();open()}else if(k.toLowerCase()==='i')diagnostics()
 });
 document.addEventListener('keyup',e=>{if(key(e)==='select'){held=false;e.preventDefault()}});window.addEventListener('blur',()=>{held=false});
};