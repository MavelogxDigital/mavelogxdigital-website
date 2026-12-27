/* Site QA. Needs a build served at localhost:4321 first:
     npm run build && npm run preview
   Run with: npm run qa  (CommonJS, hence .cjs, since package.json is type:module) */
const {chromium}=require('playwright');
const ROUTES=['/','/services/','/work/','/about/','/process/','/contact/','/insights/','/privacy/','/terms/',
 '/work/floks-speaks/','/work/syndei-embassy/','/work/mavelogx-enterprise/','/work/mavels-corner/',
 '/insights/ai-augmented-studio/','/insights/canada-ghana-corridor/','/insights/positioning-before-logo/',
 '/insights/podcast-distribution-corridor/',
 '/404.html'];
function lum(c){const m=c.match(/[\d.]+/g);if(!m)return 0;const [r,g,b]=m.slice(0,3).map(Number).map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*r+0.7152*g+0.0722*b}
function ratio(a,b){const l1=lum(a),l2=lum(b);return (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05)}
(async()=>{
 const b=await chromium.launch(); const fails=[]; let checks=0;
 for(const route of ROUTES){
  for(const [w,sch] of [[360,'dark'],[768,'dark'],[1440,'dark'],[1440,'light']]){
   const p=await b.newPage({viewport:{width:w,height:1000},colorScheme:sch});
   const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
   const r=await p.goto('http://localhost:4321'+route,{waitUntil:'networkidle'});
   await p.evaluate(()=>{document.querySelectorAll('img').forEach(i=>i.loading='eager');document.querySelectorAll('.rv').forEach(e=>e.classList.add('in'));});
   await p.waitForTimeout(500);
   // Scroll so sticky chrome is in its scrolled state. A nav that only looks
   // right at the top of the page is a bug this check exists to catch.
   await p.evaluate(()=>scrollTo(0,600));
   await p.waitForTimeout(350);
   const d=await p.evaluate(()=>{
     const t=document.body.innerText;
     // Only headings that reach the accessibility tree. Until 18 Nov 2026 this
     // collected every heading in the DOM, hidden ones included, and that made
     // the check wrong rather than merely incomplete: on /contact/ the success
     // message's hidden h2 sat between the h1 and the footer's h3s, so the
     // sequence looked valid here while a screen reader, which never sees that
     // h2, went straight from h1 to h3. Lighthouse flagged it; this did not.
     // A visually-hidden heading (clipped, not display:none) is still announced,
     // so it still counts, which is why this tests rendering rather than size.
     const inA11yTree=(h)=>{
       if(h.closest('[aria-hidden="true"]')) return false;
       if(h.hidden||h.closest('[hidden]')) return false;
       for(let e=h; e && e!==document.body; e=e.parentElement){
         const cs=getComputedStyle(e);
         if(cs.display==='none'||cs.visibility==='hidden') return false;
       }
       return true;
     };
     const hs=[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')]
       .filter(inA11yTree).map(h=>+h.tagName[1]);
     let skip=false; for(let i=1;i<hs.length;i++) if(hs[i]-hs[i-1]>1) skip=true;
     const small=[...document.querySelectorAll('a,button,summary,input[type=checkbox]+span')]
       .filter(e=>{const r=e.getBoundingClientRect();
         if(!(r.width>0)) return false;
         const p=e.closest('p');
         if(p && p.textContent.trim().length > e.textContent.trim().length + 12) return false; // inline in prose
         return r.width<24||r.height<24}).length;
     const labels=[...document.querySelectorAll('input:not([type=hidden]),textarea,select')]
       .filter(e=>!e.labels?.length&&!e.getAttribute('aria-label')).length;
     const txt=[...document.querySelectorAll('p,li,h1,h2,h3,span,a')].slice(0,160)
       .filter(e=>!e.closest('.sweep'))       // swept brand text: logotype treatment, WCAG 1.4.3
       .map(e=>{
       const c=getComputedStyle(e);
       const parse=v=>{const m=v.match(/[\d.]+/g);return m?{r:+m[0],g:+m[1],b:+m[2],a:m[3]!==undefined?+m[3]:1}:null};
       let n=e,stack=[];
       while(n){const bgc=parse(getComputedStyle(n).backgroundColor);
         if(bgc&&bgc.a>0){stack.push(bgc); if(bgc.a===1)break;} n=n.parentElement;}
       let out={r:255,g:255,b:255};
       for(let i=stack.length-1;i>=0;i--){const s2=stack[i];
         out={r:s2.r*s2.a+out.r*(1-s2.a),g:s2.g*s2.a+out.g*(1-s2.a),b:s2.b*s2.a+out.b*(1-s2.a)};}
       const bg=`rgb(${Math.round(out.r)}, ${Math.round(out.g)}, ${Math.round(out.b)})`;
       return {fg:c.color,bg,size:parseFloat(c.fontSize),w:+c.fontWeight,txt:(e.textContent||'').trim().slice(0,28)};
     }).filter(x=>x.txt);
     return {t,hs:hs.length,skip,small,labels,txt,
       // The voice line and the WhatsApp line are different numbers. Labelling
       // one with the other is the failure this guards (11.4, as amended).
       miswired:[...document.querySelectorAll('a[href^="https://wa.me/"]')]
           .filter(a=>/\d{3}/.test(a.textContent||'')).length
         +[...document.querySelectorAll('a[href^="tel:"]')]
           .filter(a=>/233/.test(a.getAttribute('href')||'')).length,
       h1:document.querySelectorAll('h1').length,
       lang:document.documentElement.lang,
       skiplink:!!document.querySelector('.skip'),
       noalt:[...document.querySelectorAll('img')].filter(i=>!i.hasAttribute('alt')).length,
       brk:[...document.querySelectorAll('img')].filter(i=>i.complete&&i.naturalWidth===0).length,
       nodim:[...document.querySelectorAll('img')].filter(i=>!i.getAttribute('width')&&!i.closest('.cs-frame')).length,
       of:document.documentElement.scrollWidth>document.documentElement.clientWidth+1,
       emptyhref:[...document.querySelectorAll('a')].filter(a=>{const h=a.getAttribute('href');return !h||h==='#'}).length,
       // The brand name is cased MavelogxDigital. Two ways it renders wrong:
       // a case-changing treatment applied over it, or a mistyped literal.
       // Both are caught. Addresses and domains are stripped first, because
       // projects@mavelogxdigital.com is lowercase and correct.
       // Owner rule, 8 Nov 2026.
       brandcase:(()=>{
         const bad=[]; const BRAND='MavelogxDigital';
         const ADDR=/[\w.+-]*@[\w.-]+|https?:\/\/\S+|\b[\w-]+\.(?:com|org|net|blog|app|ca)\b/gi;
         document.querySelectorAll('body *').forEach(e=>{
           if(e.children.length) return;
           const raw=(e.textContent||'').trim();
           if(!/mavelogxdigital/i.test(raw)) return;
           // A block with no lowercase at all is a deliberate convention, such
           // as the conspicuous all-caps a liability clause is written in. The
           // bug being guarded is the name rendering wrong while the text
           // around it reads normally.
           if(!/[a-z]/.test(raw)) return;
           const tt=getComputedStyle(e).textTransform;
           if(tt==='uppercase'||tt==='lowercase'||tt==='capitalize'){
             bad.push(tt+' applied to "'+raw.slice(0,32)+'"'); return; }
           for(const hit of (raw.replace(ADDR,'').match(/mavelogxdigital/gi)||[]))
             if(hit!==BRAND) bad.push('"'+hit+'" should be '+BRAND);
         });
         return [...new Set(bad)].slice(0,3);
       })()};
   });
   const tag=`${route} @${w}/${sch}`;
   if(r.status()!==200) fails.push(`${tag}: HTTP ${r.status()}`);
   if(d.of) fails.push(`${tag}: horizontal overflow`);
   if(d.h1!==1) fails.push(`${tag}: ${d.h1} h1 elements`);
   if(d.skip) fails.push(`${tag}: heading level skipped`);
   if(d.lang!=='en') fails.push(`${tag}: html lang="${d.lang}"`);
   if(!d.skiplink) fails.push(`${tag}: no skip link`);
   if(d.noalt) fails.push(`${tag}: ${d.noalt} img without alt`);
   if(d.brk) fails.push(`${tag}: ${d.brk} broken img`);
   if(d.nodim) fails.push(`${tag}: ${d.nodim} img without width/height`);
   if(d.labels) fails.push(`${tag}: ${d.labels} unlabelled form control`);
   if(d.small) fails.push(`${tag}: ${d.small} target under 24px (WCAG 2.2)`);
   if(d.emptyhref) fails.push(`${tag}: ${d.emptyhref} empty href`);
   if(/[↗→←]|—|–/.test(d.t)) fails.push(`${tag}: arrow or dash in text`);
   // 13.3 lists five words to grep for. The guard checked three of them, so
   // "cheap" reached a published article and only a hand pass caught it. The
   // list here is now 13.3's list, in full.
   {const v=d.t.match(/budget|affordab|cheap|price tag|price that works|without the premium/i);
    if(v) fails.push(`${tag}: retired phrase ("${v[0]}")`);}
   if(d.miswired) fails.push(`${tag}: ${d.miswired} contact link showing a number it should not`);
   for(const bc of d.brandcase) fails.push(`${tag}: brand name mis-cased, ${bc}`);
   // Case studies describe what was built, not the plumbing it was built on.
   // Naming a client's host, CMS, form handler or framework helps a competitor
   // and a reconnaissance scan, and tells a prospect nothing. Owner rule, 25 Oct 2026.
   // Exception: /about/ carries the named competencies list (owner decision, 27 Dec 2026).
   if(route!=='/about/'){const v=d.t.match(/\b(sanity|cloudflare|next\.?js|netlify|formspree|azure|eleventy|decap|firebase|nunjucks|wordpress)\b/i);
    if(v) fails.push(`${tag}: names infrastructure in copy ("${v[0]}")`);}
   if(errs.length) fails.push(`${tag}: JS error ${errs[0].slice(0,60)}`);
   for(const x of d.txt){ checks++;
     const big=x.size>=24||(x.size>=18.66&&x.w>=700); const need=big?3:4.5;
     const rr=ratio(x.fg,x.bg);
     if(rr<need) fails.push(`${tag}: contrast ${rr.toFixed(2)}:1 (need ${need}) on "${x.txt}" ${x.size}px`);
   }
   // A fixed element is the one thing on the page that can sit on top of copy.
   // Scroll to the very end, where the footer's last line comes closest to it,
   // and measure the rectangles. Owner requirement, 9 Nov 2026: the WhatsApp
   // control must not cover any text. The footer reserves --fab-space to make
   // that true; this proves it is still true rather than assuming it.
   await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
   await p.waitForTimeout(250);
   const fab = await p.evaluate(() => {
     const el = document.querySelector('.wafab');
     if (!el) return { missing: true, hits: [] };
     const f = el.getBoundingClientRect();
     const SEL = 'p,li,h1,h2,h3,h4,a,span,dd,dt,button,label,strong,em,td,th';
     const hits = [];
     for (const e of document.querySelectorAll(SEL)) {
       if (el.contains(e) || e.contains(el)) continue;
       if (e.querySelector(SEL)) continue;            // leaf nodes only
       const txt = (e.textContent || '').trim();
       if (!txt) continue;
       const cs = getComputedStyle(e);
       if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0) continue;
       if (cs.clipPath && cs.clipPath !== 'none') continue;   // visually hidden
       const r = e.getBoundingClientRect();
       if (r.width === 0 || r.height === 0) continue;
       if (r.left < f.right && r.right > f.left && r.top < f.bottom && r.bottom > f.top)
         hits.push(txt.slice(0, 40));
     }
     return { missing: false, hits: [...new Set(hits)].slice(0, 3) };
   });
   if (fab.missing) fails.push(`${tag}: no WhatsApp control on the page`);
   for (const h of fab.hits) fails.push(`${tag}: WhatsApp control covers text ("${h}")`);
   await p.close();
  }
 }
 console.log(`routes: ${ROUTES.length}  viewport/theme combos: ${ROUTES.length*4}  contrast pairs: ${checks}`);
 console.log(fails.length? 'FAILURES ('+fails.length+'):\n'+[...new Set(fails)].slice(0,40).map(f=>'  '+f).join('\n') : 'ALL CHECKS PASS');
 await b.close();
 // This script printed its failures and exited 0 until 8 Nov 2026, so every
 // contrast failure, banned glyph and retired phrase it ever found went green
 // in the chain behind it. 13.5 again: the guard ran and enforced nothing.
 process.exit(fails.length ? 1 : 0);
})();
