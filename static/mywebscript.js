'use strict';
const field = document.getElementById('feedback');
const form = document.getElementById('form');
const count = document.getElementById('count');
const result = document.getElementById('result');
const statusBox = document.getElementById('status');
const analyze = document.getElementById('analyze');
const clear = document.getElementById('clear');
const palette = {joy:'#328866',anger:'#cb5364',disgust:'#a77936',fear:'#8761b6',sadness:'#4c83bc',surprise:'#cb8750',neutral:'#85859b'};
const actions = {joy:'Consider requesting a testimonial or exploring which product attributes customers value.',anger:'Review the complaint for possible service or campaign issues and consider a timely response.',disgust:'Investigate product quality, messaging or experience issues before drawing conclusions.',fear:'Identify the source of uncertainty and consider clearer reassurance or information.',sadness:'Acknowledge the disappointment and look for potential retention or service recovery opportunities.',surprise:'Explore what exceeded or contradicted expectations before deciding on a response.',neutral:'Review the feedback for factual requests or product insights that do not carry a clear emotional signal.'};
function updateCount(){count.textContent = `${field.value.length.toLocaleString()} / 1,000`;}
function showStatus(message, error=false){result.hidden=true;statusBox.hidden=false;statusBox.textContent=message;statusBox.classList.toggle('error',error);}
function render(data){
  const dominant=data.dominant_emotion;
  if (!(dominant in palette)) throw new Error('Unexpected model response.');
  document.getElementById('emotion').textContent=dominant;
  document.getElementById('emotion').style.color=palette[dominant];
  document.getElementById('score').textContent=(data[dominant]*100).toFixed(1)+'%';
  const bars=document.getElementById('bars');bars.replaceChildren();
  Object.keys(palette).sort((a,b)=>data[b]-data[a]).forEach(label=>{
    const n=Number(data[label]);if(!Number.isFinite(n))throw new Error('Invalid model score.');
    const row=document.createElement('div');row.className='barrow';
    const name=document.createElement('span');name.className='name';name.textContent=label;
    const track=document.createElement('div');track.className='track';
    const fill=document.createElement('div');fill.className='fill';fill.style.width=`${Math.max(0,Math.min(100,n*100))}%`;fill.style.background=palette[label];track.append(fill);
    const val=document.createElement('span');val.className='percent';val.textContent=(n*100).toFixed(1)+'%';row.append(name,track,val);bars.append(row);
  });
  document.getElementById('insight').textContent=actions[dominant]+' (Rule-based suggestion.)';
  statusBox.hidden=true;result.hidden=false;
}
field.addEventListener('input',updateCount);
document.querySelectorAll('[data-example]').forEach(button=>button.addEventListener('click',()=>{field.value=button.dataset.example;updateCount();field.focus();showStatus('Ready to analyze the selected example.');}));
clear.addEventListener('click',()=>{field.value='';updateCount();showStatus('Submit feedback to see the dominant emotion and score breakdown.');field.focus();});
form.addEventListener('submit',async event=>{
  event.preventDefault();const text=field.value.trim();if(!text){showStatus('Enter some customer feedback first.',true);field.focus();return;}
  analyze.disabled=true;clear.disabled=true;field.disabled=true;document.querySelectorAll('[data-example]').forEach(b=>b.disabled=true);
  analyze.textContent='Analyzing…';showStatus('Analyzing feedback. The first request may take longer while the model loads.');
  try{const response=await fetch('/api/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text})});const data=await response.json();if(!response.ok)throw new Error(data.error||'Analysis failed.');render(data);}
  catch(error){showStatus(error.message||'Unable to analyze feedback.',true);}
  finally{analyze.disabled=false;clear.disabled=false;field.disabled=false;document.querySelectorAll('[data-example]').forEach(b=>b.disabled=false);analyze.textContent='Analyze feedback ↗';}
});
