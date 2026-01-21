const ctx = document.getElementById("pieChart").getContext("2d");

const pieChart = new Chart(ctx, {
  type: "pie",
  data: {
    labels: ["HTML", "CSS", "JavaScript", "Python"],
    datasets: [{
      data: [30, 25, 25, 20],
      backgroundColor: [
        "#ff6384",
        "#36a2eb",
        "#ffce56",
        "#4bc0c0"
      ],
      borderColor: "#fff",
      borderWidth: 2,
      hoverOffset: 15
    }]
  },
  options: {
    plugins: {
      legend: {
        position: "bottom"
      }
    }
  }
});
