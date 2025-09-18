const ENDPOINT = 'PASTE_WEB_APP_URL_DISINI'; // Ganti dengan URL Web App Apps Script kamu

document.addEventListener('DOMContentLoaded', () => {
  loadAgenda();

  document.getElementById('agendaForm').onsubmit = function(e) {
    e.preventDefault();
    const id = document.getElementById('agendaId').value;
    if (id) updateAgenda(id);
    else addAgenda();
  };

  document.getElementById('resetBtn').onclick = resetForm;
});

function loadAgenda() {
  fetch(ENDPOINT, {
    method: 'POST',
    body: JSON.stringify({ action: 'READ' })
  })
    .then(r => r.json())
    .then(res => {
      const tbody = document.getElementById('agendaTable');
      tbody.innerHTML = '';
      if (res.success) {
        res.data.forEach(item => {
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td>${item.tanggal}</td>
            <td>${item.waktu}</td>
            <td>${item.agenda}</td>
            <td>${item.tempat}</td>
            <td>${item.keterangan}</td>
            <td>
              <button onclick="editAgenda('${item.id}')">Edit</button>
              <button onclick="deleteAgenda('${item.id}')">Hapus</button>
            </td>
          `;
          tbody.appendChild(tr);
        });
      }
    });
}

function addAgenda() {
  const data = getFormData();
  fetch(ENDPOINT, {
    method: 'POST',
    body: JSON.stringify({ action: 'CREATE', ...data })
  })
    .then(r => r.json())
    .then(res => {
      if (res.success) {
        resetForm();
        loadAgenda();
      } else {
        alert('Gagal menambah agenda');
      }
    });
}

function editAgenda(id) {
  fetch(ENDPOINT, {
    method: 'POST',
    body: JSON.stringify({ action: 'READ' })
  })
    .then(r => r.json())
    .then(res => {
      if (res.success) {
        const item = res.data.find(d => d.id == id);
        if (item) {
          document.getElementById('agendaId').value = item.id;
          document.getElementById('tanggal').value = item.tanggal;
          document.getElementById('waktu').value = item.waktu;
          document.getElementById('agenda').value = item.agenda;
          document.getElementById('tempat').value = item.tempat;
          document.getElementById('keterangan').value = item.keterangan;
        }
      }
    });
}

function updateAgenda(id) {
  const data = getFormData();
  fetch(ENDPOINT, {
    method: 'POST',
    body: JSON.stringify({ action: 'UPDATE', id, ...data })
  })
    .then(r => r.json())
    .then(res => {
      if (res.success) {
        resetForm();
        loadAgenda();
      } else {
        alert('Gagal update agenda');
      }
    });
}

function deleteAgenda(id) {
  if (!confirm('Yakin hapus agenda?')) return;
  fetch(ENDPOINT, {
    method: 'POST',
    body: JSON.stringify({ action: 'DELETE', id })
  })
    .then(r => r.json())
    .then(res => {
      if (res.success) {
        loadAgenda();
      } else {
        alert('Gagal hapus agenda');
      }
    });
}

function getFormData() {
  return {
    tanggal: document.getElementById('tanggal').value,
    waktu: document.getElementById('waktu').value,
    agenda: document.getElementById('agenda').value,
    tempat: document.getElementById('tempat').value,
    keterangan: document.getElementById('keterangan').value
  };
}

function resetForm() {
  document.getElementById('agendaForm').reset();
  document.getElementById('agendaId').value = '';
}