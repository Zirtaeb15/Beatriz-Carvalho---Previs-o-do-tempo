const chave = "43a4ad0ef1b6dedd799c5611648ed185"; 

function cliqueNoBotao() {
  let cidade = document.querySelector(".input-cidade").value;

  if (!cidade) {
    alert("Digite uma Cidade");
    return;
  }

  buscarCidade(cidade);
}


async function buscarCidade(cidade) {
  try {
    const resposta = await fetch(
      "https://api.openweathermap.org/data/2.5/weather?q=" +
        cidade +
        "&appid=" +
        chave +
        "&lang=pt_br" +
        "&units=metric"
    );

    const dados = await resposta.json();

    if (resposta.status !== 200) {
      alert("Erro: " + (dados.message || "Cidade não encontrada"));
      return;
    }

    colocarNaTela(dados);
  } catch (e) {
    alert("Erro ao conectar com o servidor");
  }
}

function colocarNaTela(dados) {
  document.querySelector(".nome-cidade").innerText = dados.name;
  document.querySelector(".tempo").innerText = Math.floor(dados.main.temp) + "°C";
  document.querySelector(".descricao").innerText = dados.weather[0].description;

  let icone = dados.weather[0].icon;
  document.querySelector(".icone").src =
    "https://openweathermap.org/img/wn/" + icone + "@2x.png";
}
