// weight.js - grafico peso pagina peso
const weeklyWeights = [6.8, 7.1, 7.0, 7.3, 7.2, 7.4, 7.0];
const weightValueDetail = document.getElementById('weightValueDetail');
weightValueDetail.textContent = weeklyWeights[weeklyWeights.length - 1].toFixed(1) + ' kg';

const ctx = document.getElementById('weightChart').getContext('2d');
const chart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Lun','Mar','Mer','Gio','Ven','Sab','Dom'],
    datasets: [{
      label: 'Kg trasportati',
      data: weeklyWeights,
      borderColor: 'rgba(53,122,189,0.95)',
      backgroundColor: 'rgba(74,144,226,0.15)',
      pointBackgroundColor: 'rgba(53,122,189,1)',
      pointRadius:6,
      tension:0.25,
      fill:true
    }]
  },
  options: {
    responsive:true,
    scales:{
      y:{
        suggestedMin:6.0,
        suggestedMax:8.5
      }
    },
    plugins:{
      legend:{display:false}
    }
  }
});
