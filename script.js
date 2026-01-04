function addRow(w='', h='', q='') {
  const rows = document.getElementById('rows');
  const div = document.createElement('div');
  div.className = 'row';

  div.innerHTML = `
    <button class="remove" onclick="this.parentElement.remove(); calc()">×</button>
    <div>
      <input placeholder="W" value="${w}" oninput="calc()">
      <input placeholder="H" value="${h}" oninput="calc()">
      <input placeholder="Qty" value="${q}" oninput="calc()">
    </div>
    <div class="calc">
      <span>SQM: <b class="sqm">0.00</b></span>
      <span>SQFT: <b class="sqft">0.00</b></span>
    </div>
  `;

  rows.appendChild(div);
  calc();
}

function parseBulk() {
  const text = document.getElementById('bulk').value;
  const lines = text.split(/\n+/);
  lines.forEach(l => {
    const n = l.match(/\d+/g);
    if (n && n.length >= 3) addRow(n[0], n[1], n[2]);
  });
  document.getElementById('bulk').value = '';
}

function readImage(input) {
  const file = input.files[0];
  if (!file) return;
  document.getElementById('bulk').value = 'Reading image...';
  Tesseract.recognize(file, 'eng').then(r => {
    document.getElementById('bulk').value = r.data.text;
  });
}

function calc() {
  let tSqm = 0, tSqft = 0;
  document.querySelectorAll('.row').forEach(r => {
    const i = r.querySelectorAll('input');
    const w = i[0].value, h = i[1].value, q = i[2].value;
    let sqm = 0, sqft = 0;
    if (w && h && q) {
      const si = w * h * q;
      sqft = si / 144;
      sqm = si * 0.00064516;
    }
    r.querySelector('.sqm').innerText = sqm.toFixed(2);
    r.querySelector('.sqft').innerText = sqft.toFixed(2);
    tSqm += sqm;
    tSqft += sqft;
  });
  document.getElementById('total_sqm').innerText = tSqm.toFixed(2);
  document.getElementById('total_sqft').innerText = tSqft.toFixed(2);
}

addRow();
