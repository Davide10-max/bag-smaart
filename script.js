// script.js - homepage behavior
const weeklyWeights = [6.8, 7.1, 7.0, 7.3, 7.2, 7.4, 7.0]; // dati finti
const mainWeightEl = document.getElementById('weightValue');
const mainItemsEl = document.getElementById('mainItems');

// 3 oggetti principali (mostrati in home)
const allItems = [
  {name: 'Portafoglio', present:true},
  {name: 'Chiavi', present:false},
  {name: 'Occhiali', present:true},
  {name: 'Caricabatterie', present:true},
  {name: 'Agenda', present:false},
  {name: 'Laptop', present:true},
  {name: 'Borraccia', present:true},
  {name: 'Penna', present:true}
];

// mostra ultimo peso
mainWeightEl.textContent = weeklyWeights[weeklyWeights.length - 1].toFixed(1) + ' kg';

// mostra primi 3 oggetti
function renderMainItems(){
  mainItemsEl.innerHTML = '';
  for(let i=0;i<3;i++){
    const item = allItems[i];
    const li = document.createElement('li');
    li.textContent = item.name;
    const dot = document.createElement('span');
    dot.className = 'status-dot ' + (item.present ? 'green' : 'red');
    li.appendChild(dot);
    mainItemsEl.appendChild(li);
  }
}
renderMainItems();

// (note) la pagina completa degli oggetti è items.html e viene caricata tramite link
