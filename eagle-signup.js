/*!
 * 小鷹訓練營 頁內報名表（eagle-signup 1.1，2027-01-01）
 * 用法：在頁面放 <div id="eagle-signup"></div>，並載入本檔。沒有這個 div 時，表單會加在「六個分校」區塊後面（沒有該區塊就放在頁尾前）。
 * 單頁應用換頁時會自動在新頁面的 #eagle-signup 放入表單。
 * 頁面上所有連到舊 Google 表單（forms.gle／docs.google.com/forms）的按鈕，點了會捲到本表單，不再跳出網站。
 * 收到收件端 {"ok":true} 才顯示成功；失敗顯示「沒有送出成功」＋所選分校電話，填的內容留在表單上。
 */
(function () {
  var CFG = {
    endpoint: 'https://script.google.com/macros/s/AKfycby5WU16IT5_U7cZywx8sqv27EQB9Tz8X08zgqj4VPfGsJuUQrbGAMa08MUrLSeTw1a2/exec',   // 官網諮詢_收件程式（正式網址）
    consentVersion: 'consent-2027-01-noname',
    hq: '(06)208-5709',
    // 分校與電話：照 eagle.dada-win.com 頁面「六個分校，就近上課」；新市依 Leo 2027-01-01 定案用 (06)589-2500
    branches: [
      ['善化金牌', '台南市善化區樹人路 65 號', '(06)585-8996'],
      ['新市金牌', '台南市新市區光華街 163 號', '(06)589-2500'],   // Leo 2027-01-01 定案
      ['麻豆金牌', '台南市麻豆區信義路 101 號', '(06)571-9365'],
      ['新化志成', '台南市新化區中山路 135 號', '(06)590-0097'],
      ['大灣志成', '台南市永康區大灣三街 27 號', '(06)273-2211'],
      ['德光志成', '台南市東區崇德路 138 號', '(06)269-7566']
    ],
    times: ['全天皆可（09:00–20:00）', '上午時段（09:00–12:00）', '下午時段（13:30–17:30）', '晚間時段（18:00–20:30）'],
    focus: ['減少滑手機／提升專注力', '學會思考與讀書方法', '建立目標與自信心', '克服害羞／公眾表達', '科學實驗與數理興趣', '小六升國一學科銜接']
  };
  if (window.EAGLE_SIGNUP) for (var k in window.EAGLE_SIGNUP) CFG[k] = window.EAGLE_SIGNUP[k];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function telOf(name) { var b = CFG.branches.filter(function (x) { return x[0] === name; })[0]; return b ? name + ' ' + b[2] : '總部 ' + CFG.hq; }

  var css = '#eagle-signup{scroll-margin-top:80px}.es-wrap{max-width:640px;margin:32px auto;padding:28px 24px;background:#fff;border:1px solid #f0e2cf;border-radius:24px;box-shadow:0 12px 36px rgba(35,61,71,.08);color:#233d47;font-family:inherit}' +
    '.es-wrap h2{margin:0 0 4px;font-size:26px;line-height:1.3}.es-lead{margin:0 0 20px;color:#5b6f77;font-size:15px}' +
    '.es-f label{display:block;font-size:14px;font-weight:600;margin:0 0 16px}.es-f i{font-style:normal;color:#e86d43;font-size:12px;margin-left:4px}' +
    '.es-f input[type=text],.es-f input[type=tel],.es-f select{display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:12px 14px;font:inherit;font-size:16px;color:#233d47;background:#fffaf2;border:1.5px solid #e6d7c3;border-radius:12px}' +
    '.es-f input:focus,.es-f select:focus{outline:none;border-color:#e86d43;box-shadow:0 0 0 3px rgba(232,109,67,.15)}.es-f .es-bad{border-color:#d33!important}' +
    '.es-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media(max-width:560px){.es-row{grid-template-columns:1fr}}' +
    '.es-set{border:0;padding:0;margin:0 0 16px}.es-set legend{font-size:14px;font-weight:600;margin-bottom:8px;padding:0}.es-chips{display:flex;flex-wrap:wrap;gap:8px}' +
    '.es-chip{position:relative;margin:0!important;font-weight:500!important}.es-chip input{position:absolute;opacity:0}.es-chip span{display:inline-block;padding:8px 14px;border:1.5px solid #e6d7c3;border-radius:999px;background:#fffaf2;font-size:14px;cursor:pointer}' +
    '.es-chip input:checked+span{background:#233d47;border-color:#233d47;color:#fff}.es-chip input:focus-visible+span{outline:2px solid #e86d43}' +
    '.es-agree{display:flex!important;gap:10px;align-items:flex-start;font-weight:500!important;font-size:14px!important}.es-agree input{width:20px;height:20px;margin-top:2px;flex:none;accent-color:#e86d43}' +
    '.es-hp{position:absolute!important;left:-9999px;width:1px;height:1px}.es-err{color:#c62828;font-size:14px;margin:0 0 12px}' +
    '.es-btn{display:block;width:100%;padding:15px;border:0;border-radius:999px;background:#e86d43;color:#fff;font:inherit;font-size:17px;font-weight:700;cursor:pointer}.es-btn[disabled]{opacity:.6;cursor:wait}' +
    '.es-note{font-size:13px;color:#5b6f77;margin:12px 0 0}.es-done{outline:none}.es-done h3{margin:0 0 8px;font-size:22px;color:#2e7d32}.es-done.es-fail h3{color:#c62828}.es-done p{margin:0 0 16px;font-size:16px}' +
    '.es-again{padding:10px 18px;border:1.5px solid #233d47;border-radius:999px;background:#fff;color:#233d47;font:inherit;cursor:pointer}';

  var html = '<div class="es-wrap"><h2>線上報名・小鷹訓練營</h2>' +
    '<p class="es-lead">畢業後兩週（6/14–6/25）・每日 9:00–17:00・兩週完整費用 NT$ 2,000（含教材與實驗材料，不含午餐）。送出後由所選分校與您聯繫確認營期與繳費。</p>' +
    '<form class="es-f" novalidate>' +
    '<label>報名分校<i>必填</i><select name="branch"><option value="">請選擇就近分校</option>' +
    CFG.branches.map(function (b) { return '<option value="' + esc(b[0]) + '">' + esc(b[0] + '｜' + b[1]) + '</option>'; }).join('') + '</select></label>' +
    '<div class="es-row"><label>學生姓名<i>必填</i><input type="text" name="kid" autocomplete="off"></label>' +
    '<label>就讀國小<i>必填</i><input type="text" name="school" autocomplete="off" placeholder="例：善化國小"></label></div>' +
    '<div class="es-row"><label>家長姓名／稱呼<i>必填</i><input type="text" name="parent" autocomplete="name" placeholder="例：王媽媽"></label>' +
    '<label>聯絡電話<i>必填</i><input type="tel" name="phone" inputmode="tel" autocomplete="tel" placeholder="0912-345-678"></label></div>' +
    '<label>方便聯繫時段<i>必填</i><select name="time">' + CFG.times.map(function (t) { return '<option>' + esc(t) + '</option>'; }).join('') + '</select></label>' +
    '<fieldset class="es-set"><legend>希望孩子重點培養的方向（選填，可複選）</legend><div class="es-chips">' +
    CFG.focus.map(function (f) { return '<label class="es-chip"><input type="checkbox" name="focus" value="' + esc(f) + '"><span>' + esc(f) + '</span></label>'; }).join('') + '</div></fieldset>' +
    '<label class="es-agree"><input type="checkbox" name="agree"><span>我同意分校以我填的資料聯絡本次小鷹訓練營報名事宜，不用於其他用途，也不提供給第三方；資料保存 12 個月。</span></label>' +
    '<input type="text" name="website" class="es-hp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<p class="es-err" role="alert" hidden></p><button class="es-btn" type="submit">送出報名</button>' +
    '<p class="es-note">一次報名就是完整兩週。也可以直接打給離家最近的分校。</p></form>' +
    '<div class="es-done" tabindex="-1" hidden><h3></h3><p></p><button class="es-again" type="button">回到表單</button></div></div>';

  var qBranch = { shanhua: '善化金牌', xinshi: '新市金牌', madou: '麻豆金牌', xinhua: '新化志成', dawan: '大灣志成', deguang: '德光志成' };
  function mount(force) {
    var host = document.getElementById('eagle-signup');
    if (host && host.querySelector('.es-wrap')) return;
    if (!host) {
      if (!force) return;
      host = document.createElement('div'); host.id = 'eagle-signup';
      var anchor = document.getElementById('branches'), foot = document.querySelector('footer');
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(host, anchor.nextSibling);
      else if (foot && foot.parentNode) foot.parentNode.insertBefore(host, foot);
      else document.body.appendChild(host);
    }
    if (!document.getElementById('es-style')) { var st = document.createElement('style'); st.id = 'es-style'; st.textContent = css; document.head.appendChild(st); }
    host.innerHTML = html;
    try { var qb = qBranch[new URLSearchParams(location.search).get('branch') || '']; if (qb) host.querySelector('select[name=branch]').value = qb; } catch (e) {}
    var form = host.querySelector('form'), err = host.querySelector('.es-err'), done = host.querySelector('.es-done');

    function show(ok, title, msg) {
      done.querySelector('h3').textContent = title; done.querySelector('p').textContent = msg;
      done.classList.toggle('es-fail', !ok); done.hidden = false; form.hidden = !!ok; done.focus();
    }
    done.querySelector('.es-again').addEventListener('click', function () { done.hidden = true; form.hidden = false; form.elements.kid.focus(); });
    form.addEventListener('input', function (e) { if (e.target.classList) e.target.classList.remove('es-bad'); err.hidden = true; });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements, bad = [];
      ['branch', 'kid', 'school', 'parent', 'phone'].forEach(function (n) { var ok = f[n].value.trim() !== ''; f[n].classList.toggle('es-bad', !ok); if (!ok) bad.push(f[n]); });
      var d = f.phone.value.replace(/\D/g, '').replace(/^886/, '0');
      if (f.phone.value.trim() && !/^(09\d{8}|0[2-8]\d{7,8})$/.test(d)) { f.phone.classList.add('es-bad'); bad.push(f.phone); }
      if (bad.length) { err.textContent = '請填寫必填欄位，並確認電話正確（市話請加區碼）。'; err.hidden = false; bad[0].focus(); return; }
      if (!f.agree.checked) { err.textContent = '請勾選同意個人資料使用說明。'; err.hidden = false; f.agree.focus(); return; }
      err.hidden = true;
      var tel = telOf(f.branch.value);
      if (!CFG.endpoint) { show(false, '線上報名尚未開通', '資料沒有送出。請直接來電 ' + tel + '，您填的內容仍保留在表單上。'); return; }
      var data = { source: 'eagle', branch: f.branch.value, kid: f.kid.value.trim(), school: f.school.value.trim(), parent: f.parent.value.trim(),
        phone: f.phone.value.trim(), contactTime: f.time.value, item: [].map.call(form.querySelectorAll('input[name=focus]:checked'), function (x) { return x.value; }),
        consent: CFG.consentVersion, website: f.website.value, page: location.pathname, ver: 'eagle-signup-1' };
      var btn = form.querySelector('.es-btn'); btn.disabled = true; btn.textContent = '送出中…';
      var ctl = window.AbortController ? new AbortController() : null, tmr = ctl && setTimeout(function () { ctl.abort(); }, 15000);
      fetch(CFG.endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data), signal: ctl ? ctl.signal : undefined })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (j) {
          if (!j || j.ok !== true) throw new Error(j && j.code || 'fail');
          show(true, '已收到您的報名！', data.branch + '會在一個工作天內與您聯繫，確認營期與繳費；若沒有接到電話，請來電 ' + tel + '。');
          form.reset();
        })
        .catch(function () { show(false, '沒有送出成功', '資料沒有送出，您填的內容仍保留在表單上。請稍後再試一次，或直接來電 ' + tel + '。'); })
        .then(function () { if (tmr) clearTimeout(tmr); btn.disabled = false; btn.textContent = '送出報名'; });
    });
  }

  // 舊 Google 表單按鈕 → 捲到頁內表單
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="forms.gle"],a[href*="docs.google.com/forms"]');
    if (!a) return;
    e.preventDefault(); mount(true);
    var h = document.getElementById('eagle-signup'); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(function () { var s = document.querySelector('.es-f select[name=branch]'); if (s) s.focus({ preventScroll: true }); }, 500);
  }, true);

  // React 頁面會晚一點才畫出內容，換頁也會重畫：持續檢查（很輕），頁面上有空的 #eagle-signup 就放表單；
  // 首頁沒有 #eagle-signup 時，等「六個分校」區塊出現再放在它後面
  setInterval(function () {
    var host = document.getElementById('eagle-signup');
    if (host) { if (!host.querySelector('.es-wrap')) mount(); return; }
    if (document.getElementById('branches')) mount(true);
  }, 300);
})();
