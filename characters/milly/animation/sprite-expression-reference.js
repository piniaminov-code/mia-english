/* Original color game expressions, extracted. Run after .guide#mili and its descendant #miliImg exists. Paths are relative to the original-style HTML, not to this script; adjust to your app. The host applies talking/happy/tilt/walking/playing classes. */
const lily = document.getElementById("mili");
const MILLY_FRAMES={base:'../sprites/milly-base.png?v=1',talk:'../sprites/milly-talk.png?v=1',happy:'../sprites/milly-happy.png?v=1',tilt:'../sprites/milly-tilt.png?v=1',blink:'../sprites/milly-blink.png?v=1'};
const miliImg=document.getElementById('miliImg');let talkFlip=false;
Object.values(MILLY_FRAMES).forEach(u=>{const i=new Image();i.src=u;});
function miliFrame(){if(lily.classList.contains('walking')||lily.classList.contains('playing'))return miliImg.getAttribute('src');if(lily.classList.contains('happy'))return MILLY_FRAMES.happy;if(lily.classList.contains('tilt'))return MILLY_FRAMES.tilt;if(lily.classList.contains('talking'))return talkFlip?MILLY_FRAMES.talk:MILLY_FRAMES.base;return MILLY_FRAMES.base;}
function miliApply(){miliImg.src=miliFrame();}
new MutationObserver(miliApply).observe(lily,{attributes:true,attributeFilter:['class']});
setInterval(()=>{if(lily.classList.contains('talking')){talkFlip=!talkFlip;miliApply();}},230);
setInterval(()=>{if(!lily.classList.contains('talking')&&!lily.classList.contains('happy')&&!lily.classList.contains('tilt')&&!lily.classList.contains('walking')&&!lily.classList.contains('playing')){miliImg.src=MILLY_FRAMES.blink;setTimeout(()=>{if(miliImg.getAttribute('src')===MILLY_FRAMES.blink)miliApply();},170);}},3700);
