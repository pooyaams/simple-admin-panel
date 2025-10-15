import {getData} from "./utils.js";

const ctx = document.getElementById('salesChart');
const chartTypeBtns = document.getElementById('chartTypeBtns');
let chart = new Chart(ctx, {});

const yearlySales = getData().yearlySales;

const showChart = (data, type) => {
    chart.destroy();

    chart = new Chart(ctx, {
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

// show default chart
showChart(yearlySales, 'line');

chartTypeBtns.addEventListener('click', (event) => {
    const btn = event.target.closest('.chartTypeBtn');
    if (!btn) return;

    chartTypeBtns.querySelectorAll('button').forEach((btn) => {
        btn.classList.remove("bg-emerald-500");
        btn.classList.add("hover:bg-emerald-400");
    });

    btn.classList.add('bg-emerald-500');
    btn.classList.remove("hover:bg-emerald-400");

    const type = btn.dataset.type;

    showChart(yearlySales, type);
});