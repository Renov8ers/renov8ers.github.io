/* Renov8ers tap-a-house: uses the baseline table and formula in script.js (window.R8_ROI) */
(function(){
  "use strict";
  var ROI = window.R8_ROI; if (!ROI) return;
  var MARGIN = ROI.margin, PPSF = ROI.ppsf, JOBS = ROI.jobs;
  var ABOUT = {
    kitchen:'Cabinets, counters and backsplash.',
    bath:'Vanity, fixtures and tile, or a tub-to-shower conversion.',
    paint:'Every room repainted, with drywall repairs.',
    flooring:'New plank flooring across the main level.',
    basement:'Basic finishing that turns storage into living space.',
    masonry_tile:'Stone fireplaces, tile floors, showers and repointing.',
    siding:'Full replacement with insulation wrap.',
    roof:'Lifts the streaks and fixes the small stuff.',
    curb:'The first thing buyers see from the street.',
    pavers:'Compacted base and polymeric sand, built for freeze-thaw.',
    deck:'The old deck out, composite boards in.',
    outdoor_kitchen:'Stone-clad grill island, counters and lighting.'
  };
  var AREAS = {
    kitchen:{t:'Kitchen',j:['kitchen','flooring','paint']},
    bath:{t:'Bathroom',j:['bath','masonry_tile','paint']},
    living:{t:'Living room',j:['masonry_tile','flooring','paint']},
    bedroom:{t:'Bedroom',j:['paint','bath']},
    basement:{t:'Basement',j:['basement','masonry_tile']},
    outside:{t:'Roof and siding',j:['roof','siding']},
    front:{t:'Front yard',j:['curb','pavers']},
    back:{t:'Backyard',j:['pavers','deck','outdoor_kitchen']}
  };
  var root = document.querySelector('[data-house]'); if (!root) return;
  var $ = function(s){ return root.querySelector(s); }, $$ = function(s){ return [].slice.call(root.querySelectorAll(s)); };
  var state = {area: root.getAttribute('data-area') || 'kitchen', picks: (root.getAttribute('data-picks') || '').split(',').filter(Boolean)};
  function r50(x){ return Math.round(x/50)*50; }
  function money(x){ return '$' + Math.round(x).toLocaleString('en-US'); }
  function el(tag, cls, text){ var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var xs = $('#x-sqft'), xv = $('#x-value'), touched = false;
  function calc(k){
    var j = JOBS[k], sqft = +xs.value || 1800, hv = +xv.value || sqft*PPSF;
    var f = j.s ? Math.min(1.8, Math.max(0.6, sqft/1800)) : 1, p = j.b*f*MARGIN;
    var lo = r50(p*.92), hi = r50(p*1.12), lift = hv*j.p/100;
    return {k:k, t:j.t, d:ABOUT[k], lo:lo, hi:hi, p:j.p, lift:lift, vpd:lift/((lo+hi)/2)};
  }
  function ranked(ks){ return ks.map(calc).sort(function(a,b){ return b.vpd - a.vpd; }); }
  function toggle(k){
    var i = state.picks.indexOf(k); if (i < 0) state.picks.push(k); else state.picks.splice(i,1); render();
  }
  function jobRow(r, mx, withDesc){
    var on = state.picks.indexOf(r.k) >= 0;
    var b = el('button','job' + (on ? ' on' : '')); b.type = 'button'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.setAttribute('data-job', r.k);
    var n = el('span','job-n'); n.appendChild(el('b', null, r.t)); if (withDesc) n.appendChild(el('span','job-d', r.d)); b.appendChild(n);
    var v = el('span','job-v'); v.appendChild(el('b', null, '$' + r.vpd.toFixed(2))); v.appendChild(el('span', null, r.vpd < 1 ? 'per $1, lower return' : 'per $1')); b.appendChild(v);
    var m = el('span','job-m'); m.appendChild(el('span', null, 'Costs ' + money(r.lo) + ' – ' + money(r.hi))); m.appendChild(el('span', null, 'Could add ' + money(r.lift) + ' (+' + r.p.toFixed(1) + '%)')); b.appendChild(m);
    var bar = el('span','job-bar'), i = el('i'); i.style.width = Math.max(4, r.vpd/mx*100) + '%'; bar.appendChild(i); b.appendChild(bar);
    b.appendChild(el('span','job-add', on ? 'Added' : 'Add'));
    b.addEventListener('click', function(){ toggle(r.k); });
    return b;
  }
  function swap(box, nodes){
    var a = document.activeElement, k = a && box.contains(a) && a.getAttribute('data-job');
    box.textContent = ''; nodes.forEach(function(n){ box.appendChild(n); });
    if (k) { var n = box.querySelector('[data-job="' + k + '"]'); if (n) n.focus({preventScroll:true}); }
  }
  function render(){
    var all = ranked(Object.keys(JOBS)), mx = all[0].vpd, A = AREAS[state.area];
    root.setAttribute('data-area', state.area);
    Object.keys(JOBS).forEach(function(k){ root.classList.toggle('has-' + k, state.picks.indexOf(k) >= 0); });
    $$('[data-pin]').forEach(function(p){
      var k = p.getAttribute('data-pin'), main = calc(AREAS[k].j[0]), n = AREAS[k].j.filter(function(j){ return state.picks.indexOf(j) >= 0; }).length;
      p.setAttribute('aria-pressed', k === state.area ? 'true' : 'false'); p.classList.toggle('has', n > 0);
      var b = p.querySelector('[data-best]'); if (b) b.textContent = '$' + main.vpd.toFixed(2);
    });
    $$('.ar').forEach(function(g){ var k = g.getAttribute('data-area'); g.classList.toggle('lit', AREAS[k] && (k === state.area || AREAS[k].j.some(function(j){ return state.picks.indexOf(j) >= 0; }))); g.classList.toggle('cur', k === state.area); });
    $('[data-area-title]').textContent = A.t;
    swap($('[data-area-jobs]'), A.j.map(calc).map(function(r){ return jobRow(r, mx, true); }));
    var rk = $('[data-rank]'); if (rk) { swap(rk, all.map(function(r){ var li = el('li'); li.appendChild(jobRow(r, mx, false)); return li; })); }
    var ps = ranked(state.picks), lo = 0, hi = 0, p = 0, lift = 0;
    ps.forEach(function(r){ lo += r.lo; hi += r.hi; p += r.p; lift += r.lift; });
    var has = ps.length > 0;
    root.classList.toggle('empty', !has);
    function put(k, t){ $$('[data-t="' + k + '"]').forEach(function(e){ e.textContent = t; }); }
    put('count', has ? ps.length + (ps.length === 1 ? ' upgrade' : ' upgrades') : 'No upgrades yet');
    put('price', has ? money(lo) + ' – ' + money(hi) : '$0');
    put('lift', has ? '+' + money(lift) : '$0');
    put('boost', has ? '+' + p.toFixed(1) + '%' : '0%');
    put('vpd', has ? '$' + (lift/((lo+hi)/2)).toFixed(2) : '$0');
    $$('[data-cta]').forEach(function(a){ a.href = (root.getAttribute('data-base') || '') + 'contact.html' + (has ? '?jobs=' + encodeURIComponent(state.picks.join(',')) : '') + '#estimate'; });
  }
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function pick(k){
    if (!AREAS[k]) return;
    state.area = k; render();
    /* on a phone the options sit under the house: bring them into view without losing the house */
    if (window.innerWidth <= 1060) {
      var r = $('[data-area-jobs]').firstChild.getBoundingClientRect(), over = r.bottom - (window.innerHeight - 70);
      if (over > 0) window.scrollBy({top: Math.min(over, 320), behavior: still ? 'auto' : 'smooth'});
    }
  }
  $$('[data-pin]').forEach(function(p){ p.addEventListener('click', function(){ pick(p.getAttribute('data-pin')); }); });
  var svg = $('.house-svg'); if (svg) svg.addEventListener('click', function(e){ var g = e.target.closest('[data-area]'); if (g && g !== root) pick(g.getAttribute('data-area')); });
  xs.addEventListener('input', function(){ if (!touched) { var s = +xs.value; if (s >= 400) xv.value = Math.round(s*PPSF/1000)*1000; } render(); });
  xv.addEventListener('input', function(){ touched = true; render(); });
  render();
})();
