const ctx = document.getElementById('marketChart');
new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr'],
    datasets: [{
      label: 'Maize Prices',
      data: [3000, 3500, 4000, 4500],
      borderWidth: 2
    }]
  }
});
