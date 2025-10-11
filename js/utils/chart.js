const ctx = document.getElementById('salesChart');

const showChart = (data, type) => {
    new Chart(ctx, {
        type: type,
        data: {
            labels: [
                'January', 'February', 'March', 'April', 'May', 'June',
                'July', 'August', 'September', 'October', 'November', 'December'
            ],
            datasets: [{
                label: 'Sales (USD)',
                data: data,
                backgroundColor: 'rgba(16, 185, 129, 0.6)',
                borderColor: 'rgb(16, 185, 129)',
                borderWidth: 2,
                borderRadius: 6,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: '#71717a'
                    },
                    grid: {
                        color: 'rgba(161, 161, 170, 0.2)'
                    }
                },
                x: {
                    ticks: {
                        color: '#71717a'
                    },
                    grid: {
                        display: false
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

showChart([1200, 1900, 3000, 2500, 3200, 4000, 3800, 4200, 3600, 4400, 4800, 5000], 'line');
