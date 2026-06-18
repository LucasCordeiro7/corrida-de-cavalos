// // função para sortear o tempo de cada volta, que vai de 7 a 9 segundos
// function sortearvolta() {
//   let sorteado = Math.random() * 2 + 7;
//   let fatorado = sorteado.toFixed(1);
//   return Number(fatorado);
// }

// // função para calcular o tempo total de cada cavalo e mostrar o pódio
// function volta() {
//   let qtdvoltas = ipt_voltas.value;
//   let quantidade = sel.value;
//   let nomeCavalo = ``;
//   let mensagemPodio = "";
//   let mensagem = "";

//   let listacavalos = [];
//   let listatempo = [];

//   let primeiro = null;
//   let segundo = null;
//   let terceiro = null;

//   // loop para inserir o nome de cada cavalo
//   for (let index = 0; index < quantidade; index++) {
//     nomeCavalo = prompt(`Insira o nome do cavalo ${index + 1}`);

//     let cavalo = {
//       nome: nomeCavalo,
//       total: 0,
//     };

//     listacavalos.push(cavalo);
//   }

//   // loop para sortear o tempo de cada cavalo em cada volta e calcular o tempo total
//   for (let j = 0; j < qtdvoltas; j++) {
//     let voltaAtual = j;

//     mensagem += `<br><br>Volta${j + 1}<br> `;

//     for (let index = 0; index < listacavalos.length; index++) {
//       let cavaloAtual = listacavalos[index];

//       let temposorteado = sortearvolta();
//       listacavalos[index].total += Number(temposorteado);

//       mensagem += ` Cavalo: ${cavaloAtual.nome} – ${temposorteado.toFixed(1)}  tempo total: ${cavaloAtual.total.toFixed(1)}<br>`;
//     }
//   }

//   div_mensagem.innerHTML = `${mensagem}`;

//   podio();
//   btn_largada.style.display = "none";
// }

// function podio() {
//   btn_podio.style.display = "block";

//   primeiro = listacavalos[0]; // inicializa o primeiro cavalo como o primeiro da lista

//   // loop para encontrar o cavalo com o menor tempo total (primeiro lugar)
//   for (let index = 0; index < listacavalos.length; index++) {
//     let cavaloAtual = listacavalos[index];

//     if (cavaloAtual.total < primeiro.total) {
//       primeiro = cavaloAtual;
//     }
//   }

//   // loop para encontrar o cavalo com o segundo menor tempo total (segundo lugar)
//   for (let index = 0; index < listacavalos.length; index++) {
//     let cavaloAtual = listacavalos[index];
//     if (
//       cavaloAtual != primeiro &&
//       (segundo == null || cavaloAtual.total < segundo.total)
//     ) {
//       segundo = cavaloAtual;
//     }
//   }

//   // loop para encontrar o cavalo com o terceiro menor tempo total (terceiro lugar)
//   for (let index = 0; index < listacavalos.length; index++) {
//     let cavaloAtual = listacavalos[index];

//     if (
//       cavaloAtual != primeiro &&
//       cavaloAtual != segundo &&
//       (terceiro == null || cavaloAtual.total < terceiro.total)
//     ) {
//       terceiro = cavaloAtual;
//     }
//   }
//   if (terceiro == null) {
//     terceiro = { nome: "", total: 0 };
//   }

//   mensagemPodio = `
//             1° Lugar - ${primeiro.nome}, tempo: ${primeiro.total.toFixed(1)} <br>
//             2° Lugar - ${segundo.nome}, tempo: ${segundo.total.toFixed(1)} <br>
//             3° Lugar - ${terceiro.nome}, tempo: ${terceiro.total.toFixed(1)} <br> `;

//   div_mensagem.innerHTML = `${mensagemPodio}`;

// }

let listacavalos = [];
let primeiro = null;
let segundo = null;
let terceiro = null;

// função para sortear o tempo de cada volta, que vai de 7 a 9 segundos
function sortearvolta() {
  let sorteado = Math.random() * 2 + 7;
  let fatorado = sorteado.toFixed(1);
  return Number(fatorado);
}

// função para calcular o tempo total de cada cavalo e liberar o botão do pódio
function volta() {
  listacavalos = [];
  primeiro = null;
  segundo = null;
  terceiro = null;
  let qtdvoltas = ipt_voltas.value;
  let quantidade = sel.value;
  let mensagem = "";
  let nomesDigitados = ipt_nome.value.split(",");
  let form = document.getElementById("form");
  let corrida = document.getElementById("corrida");
  let content = document.querySelector(".content");

  if (nomesDigitados.length != quantidade) {
    alert(`Adicione ${quantidade} cavalos para avançar!`);
    return;
  }
   form.style.opacity = "0";

  setTimeout(() => {
    form.style.display = "none";
    corrida.style.display = "block";
    content.style.background = "transparent";
    content.style.border = "none";
    content.style.boxShadow = "none";
    document.querySelector(".content").style.maxWidth = "950px";
  }, 500);
  // loop para inserir o nome de cada cavalo
  for (let index = 0; index < quantidade; index++) {
    let nomeFormatado = nomesDigitados[index].trim();

    let cavalo = {
      nome: nomeFormatado,
      total: 0,
    };

    listacavalos.push(cavalo);
  }

  // loop para sortear o tempo de cada cavalo em cada volta e calcular o tempo total
  for (let j = 0; j < qtdvoltas; j++) {
    mensagem += `<div class="volta">
                    <h3>🏇 Volta ${j + 1}</h3>`;

    for (let index = 0; index < listacavalos.length; index++) {
      let cavaloAtual = listacavalos[index];

      let temposorteado = sortearvolta();
      listacavalos[index].total += Number(temposorteado);
    }
      // mensagem += `
      //   ${cavaloAtual.nome} percorreu a volta em ${temposorteado.toFixed(1)}s
      //   (Total: ${cavaloAtual.total.toFixed(1)}s)<br>
      //   `;
        let ranking = [];
        for (let i = 0; i < listacavalos.length; i++) {
          ranking.push(listacavalos[i]);
        }
      
      
      ranking.sort(function(a, b) {
      return a.total - b.total;
      });
      for (let i = 0; i < 3 && i < ranking.length; i++) {
        let posicao = "";
        if (i == 0) {
          posicao = "🥇";
        } else if (i == 1) {
          posicao = "🥈";
        } else if (i == 2) {
          posicao = "🥉";
        } else {
          posicao = `${i + 1}º`;
        }
        mensagem += `
          <p>${posicao} ${ranking[i].nome} - ${ranking[i].total.toFixed(1)}s</p>
        `;
      }
      mensagem += `</div>`;
  }

  div_corrida.innerHTML = `${mensagem}`;

  btn_largada.style.display = "none";
  btn_podio.style.display = "block";
}

// função para salvar os dados dos cavalos no sessionStorage e redirecionar para a página do pódio
function podio() {
  sessionStorage.setItem("RANKING_CAVALOS", JSON.stringify(listacavalos));
  window.location.href = "../HTML/placar.html";
}

// função para carregar os dados dos cavalos do sessionStorage, calcular o pódio e mostrar a mensagem final
function carregarPlacar() {
  btn_pod.style.display = "none";
  let dadosSalvos = sessionStorage.getItem("RANKING_CAVALOS");
  let mensagemPodio = "";

  if (dadosSalvos != null) {
    listacavalos = JSON.parse(dadosSalvos);

    primeiro = listacavalos[0]; // inicializa o primeiro cavalo como o primeiro da lista

    // loop para encontrar o cavalo com o menor tempo total (primeiro lugar)
    for (let index = 0; index < listacavalos.length; index++) {
      let cavaloAtual = listacavalos[index];

      if (cavaloAtual.total < primeiro.total) {
        primeiro = cavaloAtual;
      }
    }

    // loop para encontrar o cavalo com o segundo menor tempo total (segundo lugar)
    for (let index = 0; index < listacavalos.length; index++) {
      let cavaloAtual = listacavalos[index];
      if (
        cavaloAtual != primeiro &&
        (segundo == null || cavaloAtual.total < segundo.total)
      ) {
        segundo = cavaloAtual;
      }
    }

    // loop para encontrar o cavalo com o terceiro menor tempo total (terceiro lugar)
    for (let index = 0; index < listacavalos.length; index++) {
      let cavaloAtual = listacavalos[index];

      if (
        cavaloAtual != primeiro &&
        cavaloAtual != segundo &&
        (terceiro == null || cavaloAtual.total < terceiro.total)
      ) {
        terceiro = cavaloAtual;
      }
    }

    if (terceiro == null) {
      terceiro = { nome: "Ninguém", total: 0 };
    }
    if (segundo == null) {
      segundo = { nome: "Ninguém", total: 0 };
    }
    mensagemPodio = `
    <h2>🏁 PÓDIO FINAL 🏁</h2><br>
    1° Lugar - 🥇 ${primeiro.nome}, tempo: ${primeiro.total.toFixed(1)}s <br>
    2° Lugar - 🥈 ${segundo.nome}, tempo: ${segundo.total.toFixed(1)}s <br>
    3° Lugar - 🥉 ${terceiro.nome}, tempo: ${terceiro.total.toFixed(1)}s <br> `;

    div_mensagem.innerHTML = `${mensagemPodio}`;
  } else {
    div_mensagem.innerHTML = "Nenhuma corrida foi realizada ainda.";
  }
}