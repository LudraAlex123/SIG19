const D=document,B=document.body,ds=B.dataset,$=s=>D.querySelector(s);
const PIKM_URL='https://tr.ee/pl72gcTcvS';
const DEMO=false; // true = tampilkan riwayat contoh saat belum ada skrining (untuk presentasi)
const DEMO_HIST=[{s:31,k:'Sedang',d:'2026-10-16'},{s:28,k:'Ringan',d:'2026-10-30'},{s:26,k:'Ringan',d:'2026-11-13'},{s:34,k:'Sedang',d:'2026-11-27'}];
const Q=["Saya takut pada orang yang memiliki otoritas atau wewenang (misalnya dosen, atasan, atau pejabat).", "Saya merasa terganggu jika wajah saya memerah (blushing) di depan orang lain.", "Pesta dan acara-acara sosial membuat saya merasa takut.", "Saya menghindari berbicara dengan orang yang tidak saya kenal.", "Dikritik membuat saya merasa sangat takut.", "Rasa takut dipermalukan membuat saya menghindari melakukan sesuatu atau berbicara dengan orang lain.", "Berkeringat di depan orang lain membuat saya merasa sangat tertekan/tidak nyaman.", "Saya menghindari pergi ke pesta atau acara kumpul-kumpul.", "Saya menghindari aktivitas di mana saya menjadi pusat perhatian.", "Berbicara dengan orang asing membuat saya merasa takut.", "Saya menghindari keharusan untuk berpidato, presentasi, atau berbicara di depan umum.", "Saya akan melakukan apa saja agar terhindar dari kritik.", "Jantung berdebar kencang mengganggu saya saat berada di sekitar orang lain.", "Saya takut melakukan sesuatu ketika orang lain mungkin sedang memperhatikan saya.", "Dipermalukan atau terlihat bodoh adalah salah satu ketakutan terbesar saya.", "Saya menghindari berbicara dengan siapa pun yang memiliki otoritas atau wewenang.", "Gemetar (trembling) di depan orang lain membuat saya merasa sangat tertekan."];
const S=['Tidak sama sekali','Sedikit','Cukup / Sedang','Sangat','Sangat ekstrem'];
const CATS=[[0,20,'Normal','#7ED9B8'],[21,30,'Ringan','#8FD3FF'],[31,40,'Sedang','#FFD97A'],[41,50,'Berat','#FF9EBB'],[51,68,'Sangat berat','#E86A92']];
const cat=s=>CATS.find(c=>s>=c[0]&&s<=c[1]),byKey=k=>CATS.find(c=>c[2]===k);
const rd=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}};
const wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const rm=k=>{try{localStorage.removeItem(k)}catch(e){}};
const getH=()=>{const h=rd('sc_hist',[]);return h.length?h:(DEMO?DEMO_HIST:[])};
const U=Object.assign({name:'Aisyah',email:'aisyah@students.uii.ac.id'},rd('sc_user',{}));
if(/^\d+$/.test(U.name))U.name='Aisyah'; // nama berupa NIM dianggap belum diisi
U.initial=(U.name||'A').trim().charAt(0).toUpperCase()||'A';
const label=k=>k=='Normal'?'Normal':'Kecemasan Sosial '+k;

/* ---------- navigasi ---------- */
const IC={dashboard:'<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',kuesioner:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',riwayat:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',akun:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'};
// 'Skrining' membuka halaman Penjelasan dulu supaya disclaimer tidak terlewat
const NAV=[['dashboard','Beranda','dashboard.html'],['kuesioner','Skrining','penjelasan.html'],['pelajari','Pelajari','pelajari.html'],['tips','Tips','tips.html'],['riwayat','Riwayat','riwayat.html']];
const BN=[['dashboard','Beranda','dashboard.html'],['kuesioner','Skrining','penjelasan.html'],['riwayat','Riwayat','riwayat.html'],['akun','Akun','akun.html']];
let h='<div><img src="assets/logo.png" alt=""><b>SafeCheck</b>';
if(ds.nav==='app')h+=NAV.map(([k,t,u])=>`<a class="lk${ds.active===k?' on':''}" href="${u}">${t}</a>`).join('')+`<a class="lk" href="${PIKM_URL}" data-pikm>Butuh bantuan?</a><a class="av" href="akun.html" aria-label="Akun">${U.initial}</a>`;
if(ds.nav==='admin')h+='<a href="index.html">Keluar</a>';
if(ds.nav!=='none')B.insertAdjacentHTML('afterbegin','<header class="nv">'+h+'</div></header>');
if(ds.nav==='app')B.insertAdjacentHTML('beforeend','<nav class="bn" aria-label="Menu utama">'+BN.map(([k,t,u])=>`<a href="${u}" class="${ds.active===k?'on':''}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>${t}</a>`).join('')+'</nav>');
// Butuh bantuan: jika PIKM_URL sudah diisi, link dibuka di tab baru; jika belum, muncul dialog info PIK-M
const dlg=D.createElement('dialog');dlg.className='help';dlg.setAttribute('aria-labelledby','hp-t');
dlg.innerHTML='<h2 id="hp-t">Butuh bantuan?</h2><p class="t">Kamu tidak sendirian. PIK-M AUSHAF UII adalah layanan konsultasi psikolog kampus. Jika terasa berat atau mengganggu aktivitas, jangan menunggu.</p><p class="t">Jika kamu dalam keadaan darurat, segera hubungi layanan darurat atau orang terdekat.</p><p class="t" id="hp-note" style="font-size:13px" hidden>Link website konsultasi belum diisi (atur PIKM_URL di js/app.js).</p><div class="help-act"><button class="btn o" type="button" id="hp-x">Tutup</button></div>';
B.appendChild(dlg);dlg.querySelector('#hp-x').onclick=()=>dlg.close();dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
if(PIKM_URL==='#')dlg.querySelector('#hp-note').hidden=false;
D.querySelectorAll('[data-pikm]').forEach(a=>{if(PIKM_URL!=='#'){a.href=PIKM_URL;a.target='_blank';a.rel='noopener'}else{a.href='#';a.addEventListener('click',e=>{e.preventDefault();dlg.showModal()})}});
D.querySelectorAll('[data-user]').forEach(e=>e.textContent=U[e.dataset.user]);

/* ---------- form (prototipe: tanpa server, jadi tidak ada data di URL) ---------- */
D.querySelectorAll('form[data-go]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
const em=f.querySelector('[name=email]'),nm=f.querySelector('[name=nama]');
if(em&&em.value){const u=rd('sc_user',{}),e1=em.value.trim();
if(nm)u.name=nm.value.trim();else if(u.email!==e1&&!/^\d+$/.test(e1.split('@')[0]))u.name=e1.split('@')[0].replace(/^./,c=>c.toUpperCase());
u.email=e1;wr('sc_user',u)}
location.href=f.dataset.go}));
D.querySelectorAll('form').forEach(f=>{const a=f.querySelector('[data-pw]'),b=f.querySelector('[data-pw2]');
if(a&&b){const chk=()=>b.setCustomValidity(a.value===b.value?'':'Kata sandi tidak sama');a.addEventListener('input',chk);b.addEventListener('input',chk)}});
const lf=$('#lupa');if(lf)lf.addEventListener('submit',e=>{e.preventDefault();$('#lupamsg').textContent='Jika email itu terdaftar, link untuk mengatur ulang kata sandi sudah dikirim. Cek juga folder spam.'});

/* ---------- dashboard ---------- */
const MOOD={calm:['Senang mendengarnya. Kamu bisa melakukan skrining kapan saja.'],anxious:['Terima kasih sudah berbagi. Latihan napas singkat bisa membantu.','Coba latihan napas','tips.html'],tired:['Tidak apa-apa merasa lelah. Istirahat sebentar juga bagian dari merawat diri.','Lihat tips ringan','tips.html']};
D.querySelectorAll('.ch').forEach(b=>b.onclick=()=>{b.parentNode.querySelectorAll('.ch').forEach(x=>x.setAttribute('aria-pressed',x===b));
const m=MOOD[b.dataset.m];if(m&&$('#mood'))$('#mood').innerHTML=m[0]+(m[1]?` <a href="${m[2]}">${m[1]} →</a>`:'')});
if($('#lastres')){const H=getH(),l=H[H.length-1];
$('#lastres').innerHTML=l?`<p class="t">Hasil terakhirku</p><div class="rg" style="--p:${l.s/68*100};--c:${byKey(l.k)[3]}"><div><b>${l.s}</b><span>/ 68</span></div></div><span class="bd" style="--c:${byKey(l.k)[3]}">${label(l.k)}</span><a href="riwayat.html" style="font-size:14px">Lihat riwayat →</a>`
:`<p class="t">Hasil terakhirku</p><div class="rg" style="--p:0"><div><b>–</b><span>/ 68</span></div></div><p class="t">Kamu belum pernah melakukan skrining.</p><a class="btn" href="penjelasan.html">Mulai skrining pertama</a>`}

/* ---------- kuesioner ---------- */
if($('#opts')){let i=0;const A=[];
const draw=focus=>{$('#no').textContent='Pertanyaan '+(i+1)+' dari 17';$('#pct').textContent=Math.round((i+1)/17*100)+'%';$('#bar').style.width=((i+1)/17*100)+'%';$('#q').textContent=Q[i];
$('#opts').innerHTML=S.map((t,v)=>`<button class="op" aria-pressed="${A[i]===v}" data-v="${v}"><b>${v}</b>${t}</button>`).join('');
$('#next').disabled=A[i]==null;$('#next').textContent=i==16?'Lihat Hasil':'Lanjut ke No. '+(i+2)+' →';
if(focus)$('#q').focus()};
// memilih jawaban hanya mengubah status tombol (tanpa render ulang) agar fokus keyboard tidak hilang
$('#opts').onclick=e=>{const b=e.target.closest('.op');if(b){A[i]=+b.dataset.v;$('#opts').querySelectorAll('.op').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#next').disabled=false}};
$('#next').onclick=()=>{if(i<16){i++;draw(true)}else{const s=A.reduce((a,b)=>a+b,0),H=rd('sc_hist',[]);H.push({s,k:cat(s)[2],d:new Date().toISOString()});wr('sc_hist',H);location.href='hasil.html'}};
$('#prev').onclick=()=>{if(i>0){i--;draw(true)}else if(confirm('Keluar sekarang akan menghapus jawabanmu. Yakin?'))location.href='dashboard.html'};draw(false)}

/* ---------- hasil ---------- */
if($('#rg')){const H=getH(),l=H[H.length-1];
if(!l)location.replace('penjelasan.html');
else{const c=byKey(l.k),hi=['Sedang','Berat','Sangat berat'].includes(l.k);
$('#rg').style.setProperty('--p',l.s/68*100);$('#rg').style.setProperty('--c',c[3]);$('#sc').textContent=l.s;
$('#ct').textContent=label(l.k);$('#ct').style.setProperty('--c',c[3]);
$('#ds').textContent=l.k=='Normal'?'Skormu berada di rentang normal. Tetap jaga kesehatan mentalmu.':'Skormu berada pada rentang kecemasan sosial '+l.k.toLowerCase()+'. Ini gambaran awal, bukan diagnosis, dan kamu tidak sendirian.';
$('#pk').textContent=hi?'Kamu tidak harus menghadapinya sendiri. Konsultasikan dengan psikolog kampus.':'Tetap ingin bercerita? PIK-M AUSHAF UII siap membantu.';
$('#pkb').textContent=hi?'Hubungi PIK-M':'Buka website konsultasi';
if(hi)$('#pikm').style.order=-1}}

/* ---------- riwayat ---------- */
if($('#list')){const H=getH();
if(!H.length){$('#list').closest('.two').innerHTML='<section class="cd c" style="align-items:center;grid-column:1/-1"><h2>Belum ada riwayat</h2><p class="t">Hasil skrining pertamamu akan muncul di sini.</p><a class="btn" href="penjelasan.html">Mulai skrining</a></section>';$('#again').hidden=true}
else{
$('#list').innerHTML=[...H].reverse().map(x=>`<div class="it">${new Date(x.d).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}<span class="bd" style="--c:${byKey(x.k)[3]}">${x.s} · ${x.k}</span></div>`).join('');
const V=H.slice(-6),n=V.length,P=V.map((x,j)=>[50+j*(n>1?230/(n-1):0),140-x.s/68*130]); // grafik menampilkan 6 skrining terakhir
$('#ch').innerHTML=[20,30,40].map(v=>`<line x1="30" x2="310" y1="${140-v/68*130}" y2="${140-v/68*130}" stroke="#C9CDEB" stroke-dasharray="4 4"/><text x="4" y="${144-v/68*130}" font-size="11" fill="#5A5F85">${v}</text>`).join('')+`<polyline points="${P.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#4F5BD5" stroke-width="3"/>`+P.map((p,j)=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#fff" stroke="#4F5BD5" stroke-width="3"/><text x="${p[0]-14}" y="156" font-size="11" fill="#5A5F85">${new Date(V[j].d).toLocaleDateString('id-ID',{day:'numeric',month:'short'})}</text>`).join('')}}

/* ---------- latihan napas kotak: hitungan 4-3-2-1, berhenti otomatis setelah 5 siklus ---------- */
const bs=$('#bstart');if(bs){const c=$('#brc'),sr=$('#bsr'),L=['Tarik napas','Tahan','Hembuskan','Tahan'],CY=5;let step=0,t=0;
const stop=m=>{clearInterval(t);t=0;c.textContent=m||'Siap?';c.style.transform='';bs.textContent='Mulai'};
const tick=()=>{if(step>=CY*16){stop('Selesai');sr.textContent='Latihan selesai';return}
const ph=Math.floor(step/4)%4,sec=4-step%4;
if(step%4===0){c.style.transform=ph<2?'scale(1.25)':'scale(1)';sr.textContent=L[ph]}
c.innerHTML=`<div style="text-align:center"><div style="font-size:14px">${L[ph]}</div><div style="font-size:28px">${sec}</div></div>`;step++};
bs.onclick=()=>{if(t){stop();return}step=0;bs.textContent='Berhenti';tick();t=setInterval(tick,1000)}}

/* ---------- akun ---------- */
const dh=$('#delhist');if(dh)dh.onclick=()=>{if(confirm('Hapus semua riwayat skrining? Ini tidak bisa dibatalkan.')){rm('sc_hist');$('#dmsg').textContent='Riwayat skrining sudah dihapus.'}};
const da=$('#delacc');if(da)da.onclick=()=>{if(confirm('Hapus akun beserta seluruh riwayat? Ini tidak bisa dibatalkan.')){rm('sc_hist');rm('sc_user');location.href='index.html'}};
const pf=$('#pwform');if(pf)pf.addEventListener('submit',e=>{e.preventDefault();$('#pwmsg').textContent='Kata sandi diperbarui (prototipe).';pf.reset()});

/* ---------- halaman masuk: tampilkan/sembunyikan sandi, ingat saya ---------- */
const eye=$('#eye');if(eye)eye.onclick=()=>{const i=$('#pw'),show=i.type==='password';i.type=show?'text':'password';eye.setAttribute('aria-pressed',show);eye.setAttribute('aria-label',show?'Sembunyikan kata sandi':'Tampilkan kata sandi')};
const rb=$('#remember');if(rb){const em=$('#lemail'),saved=rd('sc_remember',null);if(saved){em.value=saved;rb.checked=true}
$('form[data-go]').addEventListener('submit',()=>{if(rb.checked)wr('sc_remember',em.value.trim());else rm('sc_remember')})}