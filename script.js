window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
});

document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('#skills').forEach(s => observer.observe(s));

let projects = [
  { id: 1, nama: 'MBG Tracker', desc: 'Sistem pemantauan transparansi pengelolaan MBG', tech: 'HTML, CSS, PHP, MySQL' }
];
let editId = null;

const projectBody = document.getElementById('projectBody');
const formCard    = document.getElementById('formCard');
const formTitle   = document.getElementById('formTitle');
const inputNama   = document.getElementById('inputNama');
const inputDesc   = document.getElementById('inputDesc');
const inputTech   = document.getElementById('inputTech');
const emptyMsg    = document.getElementById('emptyMsg');

function renderTable() {
  projectBody.innerHTML = '';
  if (projects.length === 0) { emptyMsg.style.display = 'block'; return; }
  emptyMsg.style.display = 'none';
  projects.forEach((p, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${p.nama}</td>
      <td>${p.desc}</td>
      <td>${p.tech}</td>
      <td>
        <button class="btn-edit" onclick="editProject(${p.id})">Edit</button>
        <button class="btn-hapus" onclick="hapusProject(${p.id})">Hapus</button>
      </td>`;
    projectBody.appendChild(tr);
  });
}

document.getElementById('btnTambah').addEventListener('click', () => {
  editId = null;
  formTitle.textContent = 'Tambah Project';
  inputNama.value = ''; inputDesc.value = ''; inputTech.value = '';
  formCard.style.display = 'block';
  formCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

document.getElementById('btnBatal').addEventListener('click', () => {
  formCard.style.display = 'none'; editId = null;
});

document.getElementById('btnSimpan').addEventListener('click', () => {
  const nama = inputNama.value.trim();
  const desc = inputDesc.value.trim();
  const tech = inputTech.value.trim();
  if (!nama || !desc) return alert('Nama dan deskripsi wajib diisi!');
  if (editId !== null) {
    const idx = projects.findIndex(p => p.id === editId);
    projects[idx] = { id: editId, nama, desc, tech };
    editId = null;
  } else {
    const newId = projects.length ? Math.max(...projects.map(p => p.id)) + 1 : 1;
    projects.push({ id: newId, nama, desc, tech });
  }
  formCard.style.display = 'none';
  renderTable();
});

window.editProject = function(id) {
  const p = projects.find(p => p.id === id);
  if (!p) return;
  editId = id;
  formTitle.textContent = 'Edit Project';
  inputNama.value = p.nama; inputDesc.value = p.desc; inputTech.value = p.tech;
  formCard.style.display = 'block';
  formCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
};

window.hapusProject = function(id) {
  if (!confirm('Hapus project ini?')) return;
  projects = projects.filter(p => p.id !== id);
  renderTable();
};

renderTable();

document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
  this.reset();
});