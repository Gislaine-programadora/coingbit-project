// Endereços dos contratos (substitua pelos reais após deploy)
const CONTRACT_ADDRESS_BNIT = "0xSeuEnderecoContratoBNIT";
const CONTRACT_ADDRESS_BBC = "0xf5dd5dcc6eb939c875e66839317ead65dd1b14d4";

document.getElementById("address-bnit").innerText = CONTRACT_ADDRESS_BNIT;
document.getElementById("address-bbc").innerText = CONTRACT_ADDRESS_BBC;

// Simulação de preços (você pode integrar API real depois)
const priceBNIT = 45.345;
const priceBBC = 0.000002;

document.getElementById("price-bnit").innerText = priceBNIT.toFixed(3);
document.getElementById("price-bbc").innerText = priceBBC.toFixed(8);

// Dados simulados para gráfico
const labels = ['6d atrás', '5d atrás', '4d atrás', '3d atrás', '2d atrás', 'Ontem', 'Hoje'];
const dataBNIT = [40, 41, 42, 43, 44, 45, priceBNIT];
const dataBBC = [0.0000015, 0.0000016, 0.0000017, 0.0000018, 0.0000019, 0.00000195, priceBBC];

// Gráfico BNIT
const ctxBNIT = document.getElementById('chartBNIT').getContext('2d');
new Chart(ctxBNIT, {
  type: 'line',
  data: {
    labels: labels,
    datasets: [{
      label: 'Preço BNIT (USD)',
      data: dataBNIT,
      borderColor: 'rgba(240, 185, 11, 1)',
      backgroundColor: 'rgba(240, 185, 11, 0.2)',
      fill: true,
      tension: 0.3,
    }]
  },
  options: {
    responsive: true,
    scales: { y: { beginAtZero: false } }
  }
});

// Gráfico BBC
const ctxBBC = document.getElementById('chartBBC').getContext('2d');
new Chart(ctxBBC, {
  type: 'line',
  data: {
    labels: labels,
    datasets: [{
      label: 'Preço BBC (USD)',
      data: dataBBC,
      borderColor: 'rgba(0, 123, 255, 1)',
      backgroundColor: 'rgba(0, 123, 255, 0.2)',
      fill: true,
      tension: 0.3,
    }]
  },
  options: {
    responsive: true,
    scales: { y: { beginAtZero: true } }
  }
});

// Botões de compra simulados
document.getElementById("buy-bnit").addEventListener("click", () => {
  alert("Função de compra BNIT simulada. Integre com MetaMask para comprar de verdade.");
});

document.getElementById("buy-bbc").addEventListener("click", () => {
  alert("Função de compra BBC simulada. Integre com MetaMask para comprar de verdade.");
});