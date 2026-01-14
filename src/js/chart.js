// ========================================
// D&D 5e Dynamic Sheet - Chart Functions
// ========================================

function initChart() {
    const ctx = document.getElementById('statsRadarChart').getContext('2d');
    statsChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ATTRIBUTES.map(a => a.short),
            datasets: [{
                label: 'Valores de Atributo',
                data: [10,10,10,10,10,10],
                backgroundColor: 'rgba(139, 0, 0, 0.2)',
                borderColor: 'rgba(139, 0, 0, 1)',
                pointBackgroundColor: 'rgba(139, 0, 0, 1)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: 'rgba(0,0,0,0.1)' },
                    grid: { color: 'rgba(0,0,0,0.1)' },
                    pointLabels: { font: { size: 12, family: 'Georgia' }, color: '#333' },
                    suggestedMin: 0,
                    suggestedMax: 20
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

function updateChart() {
    if(!statsChart) return;
    const data = ATTRIBUTES.map(a => character.stats[a.id]);
    statsChart.data.datasets[0].data = data;
    statsChart.update();
}
