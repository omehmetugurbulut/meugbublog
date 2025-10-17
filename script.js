/* posts dataset */
const posts = [
  {
    id: 1,
    title: "Yapay Zeka ve Gelecek",
    category: "teknoloji",
    desc: "Yapay zekanın hayatımıza etkileri ve gelecek fırsatlar.",
    img: "https://picsum.photos/1200/800?random=11",
    content: "<p>Yapay zeka, iş modellerini yeniden tanımlıyor. Bu yazıda temel kavramları ve uygulama alanlarını inceliyoruz.</p><p>Örnek içerik: veri, otomasyon ve etik tartışmaları...</p>"
  },
  {
    id: 2,
    title: "Modern Web Tasarım Trendleri",
    category: "tasarim",
    desc: "2025'te ön planda olacak tasarım yaklaşımları.",
    img: "https://picsum.photos/1200/800?random=22",
    content: "<p>Minimal arayüzler, büyük tipografi ve performans odaklı yaklaşımlar öne çıkıyor. Örnekler ve kaynaklar...</p>"
  },
  {
    id: 3,
    title: "Günlük Motivasyon İpuçları",
    category: "gunluk",
    desc: "Güne enerjik başlaman için kolay uygulamalar.",
    img: "https://picsum.photos/1200/800?random=33",
    content: "<p>Rutin oluşturma, kısa egzersizler ve odak yöntemleri ile gününüz daha verimli geçer.</p>"
  },
  {
    id: 4,
    title: "Yeni Teknoloji Haberleri",
    category: "teknoloji",
    desc: "Son çıkan cihazlar ve yazılımlar hakkında kısa özet.",
    img: "https://picsum.photos/1200/800?random=44",
    content: "<p>Donanım ve yazılım dünyasından kısa haberler ve analizler. Özet: yeni sürümler ve rehberler.</p>"
  },
  {
    id: 5,
    title: "Renk Kullanımı ve Tasarım",
    category: "tasarim",
    desc: "Doğru renk seçimi ile etkileyici tasarımlar oluşturma.",
    img: "https://picsum.photos/1200/800?random=55",
    content: "<p>Renk psikolojisi, kontrast ve erişilebilirlik kuralları hakkında ipuçları.</p>"
  }
];

/* global DOM refs may differ by page; guard accordingly */
function createModalIfNeeded(){
  if(document.getElementById('postModal')) return;
  const container = document.createElement('div');
  container.className = 'modal';
  container.id = 'postModal';
  const dialog = document.createElement('div');
  dialog.className = 'modal-dialog';
  const closeBtn = document.createElement('button');
  closeBtn.className = 'modal-close';
  closeBtn.id = 'closeModal';
  closeBtn.textContent = '✕';
  const content = document.createElement('div');
  content.id = 'modalContent';
  dialog.appendChild(closeBtn);
  dialog.appendChild(content);
  container.appendChild(dialog);
  document.body.appendChild(container);

  closeBtn.addEventListener('click', () => {
    container.classList.remove('open');
    document.body.style.overflow = '';
  });
  container.addEventListener('click', (e) => {
    if(e.target === container){ container.classList.remove('open'); document.body.style.overflow = ''; }
  });
}

/* utility */
function escapeHtml(s){
  return (s+'').replace(/[&<>"']/g, m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

function formatDateFake(id){
  const base = new Date(2025,0,1);
  base.setDate(base.getDate() + id * 7);
  return base.toLocaleDateString('tr-TR', {year:'numeric',month:'short',day:'numeric'});
}

/* render list of posts into #posts */
function renderPosts(list){
  const target = document.getElementById('posts');
  if(!target) return;
  target.innerHTML = '';
  if(!list || list.length === 0){
    // nothing, handled by page
    return;
  }
  list.forEach(p => {
    const art = document.createElement('article');
    art.className = 'post';
    art.innerHTML = `
      <div class="img"><img loading="lazy" src="${p.img}" alt="${escapeHtml(p.title)}"></div>
      <div class="title">${p.title}</div>
      <div class="meta">${p.desc}</div>
      <div style="font-size:13px;color:var(--muted)">Kategori: ${p.category} • ${formatDateFake(p.id)}</div>
      <div class="post-footer">
        <button class="read-btn" data-id="${p.id}">Oku</button>
        <div style="color:var(--muted);font-size:13px">Devamı →</div>
      </div>
    `;
    target.appendChild(art);
  });

  // bind read buttons
  target.querySelectorAll('.read-btn').forEach(b=>{
    b.addEventListener('click', () => {
      const id = Number(b.dataset.id);
      openModal(id);
    });
  });
}

/* modal open for post */
function openModal(id){
  createModalIfNeeded();
  const p = posts.find(x => x.id === id);
  if(!p) return;
  const content = document.getElementById('modalContent');
  content.innerHTML = `
    <h2 style="margin-bottom:6px">${p.title}</h2>
    <div style="color:var(--muted);margin-bottom:14px">${formatDateFake(p.id)} • Kategori: ${p.category}</div>
    <div style="margin-bottom:18px"><img src="${p.img}" alt="${escapeHtml(p.title)}" style="width:100%;border-radius:10px;max-height:380px;object-fit:cover" /></div>
    <div style="line-height:1.8;color:#222">${p.content}</div>
  `;
  const container = document.getElementById('postModal');
  container.classList.add('open');
  container.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}

/* wire chips if present on page */
document.addEventListener('DOMContentLoaded', () => {
  createModalIfNeeded();
  // chips
  const chipEls = document.querySelectorAll('.chip');
  if(chipEls && chipEls.length){
    chipEls.forEach(ch => {
      ch.addEventListener('click', () => {
        chipEls.forEach(x=>x.classList.remove('active'));
        ch.classList.add('active');
        const f = ch.dataset.filter;
        if(f === 'all') renderPosts(posts);
        else renderPosts(posts.filter(p => p.category === f));
        const noEl = document.getElementById('noResultsCat');
        if(noEl) noEl.style.display = (f==='all' ? (posts.length? 'none':'block') : (posts.filter(p=>p.category===f).length ? 'none':'block'));
      });
    });
  }

  // if page has #posts and no specific logic, render all by default (index/kategori)
  const target = document.getElementById('posts');
  if(target && target.children.length === 0){
    // if category param in url handled by page-specific inline script; otherwise show all
    renderPosts(posts);
  }
});
