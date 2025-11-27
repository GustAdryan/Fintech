new Chart(document.getElementById("overviewChart"), {
  type: "bar",
  data: {
    labels: ["Receitas", "Despesas"],
    datasets: [
      {
        data: [5000, 3250],
        backgroundColor: ["#22c55e", "#ef4444"],
      },
    ],
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
  },
});

new Chart(document.getElementById("categoriaChart"), {
  type: "doughnut",
  data: {
    labels: ["Moradia", "Alimentação", "Transporte", "Outras"],
    datasets: [
      {
        data: [40, 25, 20, 15],
        backgroundColor: ["#3b82f6", "#22c55e", "#eab308", "#a855f7"],
      },
    ],
  },
  options: { responsive: true },
});
