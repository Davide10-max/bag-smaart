// items.js - popolamento pagina oggetti completa
const allItems = [
  {name: 'Portafoglio', present:true},
  {name: 'Chiavi', present:false},
  {name: 'Occhiali', present:true},
  {name: 'Caricabatterie', present:true},
  {name: 'Agenda', present:false},
  {name: 'Laptop', present:true},
  {name: 'Borraccia', present:true},
  {name: 'Penna', present:true},
  {name: 'Cuffie', present:true},
  {name: 'Powerbank', present:false}
];

const fullListEl = document.getElementById('fullItemsList');
function buildFullList(){
  fullListEl.innerHTML = '';
  allItems.forEach(it=>{
    const li=document.createElement('li');
    li.textContent = it.name;
    const dot = document.createElement('span');
    dot.className = 'status-dot ' + (it.present ? 'green' : 'red');
    li.appendChild(dot);
    if(!it.present) li.classList.add('missing');
    fullListEl.appendChild(li);
  });
}
buildFullList();
