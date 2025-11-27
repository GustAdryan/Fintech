const saldo = document.getElementById("valorSaldo");
const botao = document.getElementById("toggleSaldo");
const icone = document.getElementById("iconeVisibilidade");

let saldoVisivel = false;
let valorReal = "R$ 12.540,20";

botao.addEventListener("click", () => {
  saldoVisivel = !saldoVisivel;

  if (saldoVisivel) {
    saldo.textContent = valorReal;
    icone.src = "./src/assets/img/visible.png";
  } else {
    saldo.textContent = "R$ *******";
    icone.src = "./src/assets/img/invisible.png";
  }
});
