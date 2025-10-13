// ----- CONFIG -----
const senhaCorreta = "18122008"; // troque para sua senha
// ------------------

// Função de login
function login() {
  const senhaDigitada = document.getElementById("senha").value;
  if (senhaDigitada === senhaCorreta) {
    document.getElementById("admin-panel").style.display = "block";
    document.getElementById("login-panel").style.display = "none";
  } else {
    alert("Senha incorreta!");
  }
}

/*
  INTRODUÇÃO (LOGO + BARRA DE CARREGAMENTO)
*/
document.addEventListener("DOMContentLoaded", function() {
  // Espera 3.5 segundos e depois mostra o conteúdo
  setTimeout(() => {
    const intro = document.getElementById("intro");
    const conteudo = document.getElementById("conteudo");
    if (intro && conteudo) {
      intro.classList.add("fade-out");
      setTimeout(() => {
        intro.style.display = "none";
        conteudo.style.display = "block";
      }, 600);
    }
  }, 3500);

  carregarDados();
  atualizarListaComNovosNomes();
  ordenarPlacar();
});

/*
  LISTA ATUALIZADA DE PARTICIPANTES
*/
function atualizarListaComNovosNomes() {
  const tabela = document.getElementById("tabela-participantes");
  const tbody = tabela.querySelector("tbody");

  const nomesCodigo = [
    "01 - Elsio Sniper 🏇🏽",
    "02 - Nathan Ribeiro 🔰",
    "03 - Ramon Ritz",
    "04 - Vitor mori 🔰👻",
    "05 - luiz henrique 🔰👻",
    "06 - Arthur henrique 🔰👻",
    "07 - Luana C.O.E ☠",
    "08 - Jeferson C.O.E ☠",
    "09 - Léo C.O.E ☠",
    "10 - Everton Ribeiro🔰👻",
    "11 - Matheus. F 🔰👻",
    "12 - André 🔰",
    "14 - Bento 🔰",
    "15 - Cordeiro",
    "16 - Vagner 🔰",
    "17 - Jonatan 🔰",
    "18 - Otavio 🔰",
    "19 - Eduardo Moreira⚔",
    "20 - Denilson 🤠",
    "21 - Bruno",
    "22 - Vitor Bernini",
    "23 - Jan andrzej BC",
    "24 - Junior",
    "25 - Ricardo Salviano 🔰",
    "26 - Nereu",
    "27 - Egon",
    "28 - Marcelo Rodrigues",
    "29 - Alexandre Reis",
    "30 - Alexandre Gentil 🔰",
    "31 - Grespan",
    "32 - Peters",
    "33 - Stipp",
    "34 - ferreira",
    "35 - Santana BC",
    "36 - Gustavo",
    "37 - Guilherme",
    "38 - Anderson",
    "39 - César",
    "40 - Rafael CP",
    "41 - Alexandre CP",
    "42 - Tiago CP",
    "43 - Rafael BC",
    "44 - Perin",
    "45 - França 🔰👻",
    "46 - Maxime",
    "47 - Junior C.O.E ☠",
    "48 - Walace M500 🤕",
    "49 - Pedro Taramelli 🤕",
    "50 - Jorge Baptista 🤕",
    "51 - Eduardo Viana 🤕",
    "52 - Matheus Queisada 🤕",
    "53 - Guilherme Kaihara 🤕",
    "54 - Acácio Professor 🤕",
    "55 - Lucas Zang 🤕",
    "56 - Guilherme Aragão 🤕",
    "57 - Carlos Justo 🤕",
    "58 - Wesley BB🤕",
    "59 - Renato Luppi 🤕",
    "60 - Lucas Alves 🤕",
    "61 - Halyson Inácio 🤕",
    "62 - Sr. Ken 🤕",
    "63 - Lucas Ricardo 🤕",
    "64 - Alan 🤕",
    "65 - Miguel Z 🤕",
    "66 - João Ramos💐🤕",
    "67 - Pedro Miguel 🤕",
    "68 - Zani KZ10 🤕",
    "69 - Gabriel 🦈 🤕",
    "70 - Thiago 🦈🤕",
    "71 - Marcelo Rideki 🤕",
    "72 - Alesandro D.A.C🐒",
    "73 - ALEX D.A.C 🐒",
    "74 - Victor D.A.C 🐒",
    "75 - DUTRA D.A.C 🐒",
    "76 - Andrey D.A.C 🐒",
    "77 - Aramayo D.A.C🐒",
    "78 - Allan D.A.C 🐒",
    "79 - Trinidad D.A.C 🐒",
    "80 - Gustavo D.A.C 🐒",
    "81 - Gabriel ⚔",
    "82 - Letícia ⚔",
    "83 - Samuel",
    "84 - Marco ™6️⃣",
    "85 - Lyel",
    "86 - Leo",
    "87 - Scooby LGAM 🐺",
    "88 - Rogerio👻",
    "89 - Volpi",
    "90 - Raphão BC",
    "91 - Montanha 🐯",
    "92 - Miguel",
    "93 - Friza 🦥",
    "94 - Márcio 🦥",
    "95 - Doc ™6️⃣",
    "96 - Boniquenga 🐯",
    "97 - Lekinho 🐯",
    "98 - Leal 🐯",
    "99 - Ivison",
    "100 - Nathan 🔥",
    "101 - Camila 🔥",
    "102 - Kauê 🔥",
    "103 - Débora 🔥",
    "104 - Jhon 🔥",
    "105 - Dani 🔥",
    "106 - Dudu 🔥",
    "107 - Ramil 🔥",
    "108 - Murilo 🔥",
    "109 - Cadu 🔥",
    "110 - Alex 🔥",
    "111 - Duh - COTAM",
    "112 - Mateus 🧀 - COTAM",
    "113 - Custodio 🔥",
    "114 - Rufino",
    "115 - Altair 6AC",
    "116 - Luan importados🪓",
    "117 - Mairso🪓",
    "118 - Navalha🪓",
    "119 - William 🪓",
    "120 - Roberto 🪓",
    "121 - DESERT T.A.C 💀",
    "122 - IAGO T.A.C 💀",
    "123 - CARMONA T.A.C 💀",
    "124 - COXINHA T.A.C 💀",
    "125 - INDIO T.A.C 💀",
    "126 - PIM T.A.C 💀",
    "127 - Sidy 🪓"
  ];

  const existentes = Array.from(tbody.rows).map(r => r.cells[1]?.innerText.trim());

  nomesCodigo.forEach(nomeCompleto => {
    const partes = nomeCompleto.split(" - ");
    const numero = partes[0].trim();
    const nome = partes[1] ? partes[1].trim() : nomeCompleto;
    if (!existentes.includes(nome)) {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${numero}</td><td>${nome}</td><td>0</td>`;
      tbody.appendChild(tr);
    }
  });

  salvarDados();
}

/*
  UTILITÁRIOS DE ORDENAÇÃO
*/
function sortTableNumeric(tableId, columnIndex, descending = true) {
  const tabela = document.getElementById(tableId);
  if (!tabela) return;
  const rows = Array.from(tabela.rows).slice(1);
  function parseNumero(text) {
    if (!text) return 0;
    const cleaned = text.toString().trim().replace(/\s/g, "").replace(/\./g, "").replace(/,/g, ".");
    const n = parseFloat(cleaned);
    return isNaN(n) ? 0 : n;
  }
  rows.sort((a, b) => {
    const va = parseNumero(a.cells[columnIndex].innerText);
    const vb = parseNumero(b.cells[columnIndex].innerText);
    return descending ? vb - va : va - vb;
  });
  rows.forEach(row => tabela.tBodies[0].appendChild(row));
}

function destacarLider(tableId) {
  const tabela = document.getElementById(tableId);
  if (!tabela) return;
  for (let i = 1; i < tabela.rows.length; i++) {
    tabela.rows[i].classList.remove("lider");
  }
  if (tabela.rows.length > 1) {
    tabela.rows[1].classList.add("lider");
  }
}

function ordenarPlacar() {
  sortTableNumeric("tabela-participantes", 2, true);
  sortTableNumeric("tabela-times", 1, true);
  destacarLider("tabela-participantes");
  destacarLider("tabela-times");
  salvarDados();
}

/*
  FUNÇÕES DE EDIÇÃO / APAGAR / SOMAR
*/
function editarParticipante() {
  const numero = document.getElementById("numParticipante").value.trim();
  const nome = document.getElementById("nomeParticipante").value.trim();
  const valorRaw = document.getElementById("valorParticipante").value;
  if (!numero) { alert("Informe o número do participante."); return; }

  const tabela = document.getElementById("tabela-participantes");
  let encontrado = false;
  for (let i = 1; i < tabela.rows.length; i++) {
    if (tabela.rows[i].cells[0].innerText.trim() === numero) {
      if (nome) tabela.rows[i].cells[1].innerText = nome;
      if (valorRaw !== "") {
        let pontosAtuais = parseInt(tabela.rows[i].cells[2].innerText) || 0;
        let novosPontos = parseInt(valorRaw) || 0;
        tabela.rows[i].cells[2].innerText = pontosAtuais + novosPontos;
      }
      encontrado = true;
      break;
    }
  }

  if (!encontrado) {
    if (!nome || valorRaw === "") {
      alert("Para adicionar um novo participante, informe também nome e pontos.");
      return;
    }
    const novaLinha = tabela.insertRow(-1);
    novaLinha.insertCell(0).innerText = numero;
    novaLinha.insertCell(1).innerText = nome;
    novaLinha.insertCell(2).innerText = valorRaw;
  }

  ordenarPlacar();
  document.getElementById("numParticipante").value = "";
  document.getElementById("nomeParticipante").value = "";
  document.getElementById("valorParticipante").value = "";
}

function apagarParticipante() {
  const numero = document.getElementById("numParticipante").value.trim();
  if (!numero) {
    alert("Digite o número do participante que deseja apagar.");
    return;
  }

  const tabela = document.getElementById("tabela-participantes");
  let apagado = false;

  for (let i = 1; i < tabela.rows.length; i++) {
    if (tabela.rows[i].cells[0].innerText.trim() === numero) {
      const nome = tabela.rows[i].cells[1].innerText;
      if (confirm(`Tem certeza que deseja apagar "${nome}" (nº ${numero})?`)) {
        tabela.deleteRow(i);
        apagado = true;
        break;
      } else return;
    }
  }

  if (apagado) {
    salvarDados();
    ordenarPlacar();
    alert("Participante removido com sucesso!");
  } else {
    alert("Número não encontrado!");
  }

  document.getElementById("numParticipante").value = "";
}

/*
  SALVAR / CARREGAR / VENCEDOR
*/
function salvarDados() {
  localStorage.setItem("tabelaParticipantes", document.getElementById("tabela-participantes").innerHTML);
  localStorage.setItem("tabelaTimes", document.getElementById("tabela-times").innerHTML);
}

function carregarDados() {
  const tabelaP = document.getElementById("tabela-participantes");
  const tabelaT = document.getElementById("tabela-times");
  if (localStorage.getItem("tabelaParticipantes")) tabelaP.innerHTML = localStorage.getItem("tabelaParticipantes");
  if (localStorage.getItem("tabelaTimes")) tabelaT.innerHTML = localStorage.getItem("tabelaTimes");
}

function verVencedor() {
  const tabelaP = document.getElementById("tabela-participantes");
  const tabelaT = document.getElementById("tabela-times");
  let vencedorParticipante = "Nenhum", pontosP = 0;
  if (tabelaP.rows.length > 1) {
    vencedorParticipante = tabelaP.rows[1].cells[1].innerText;
    pontosP = tabelaP.rows[1].cells[2].innerText;
  }
  let vencedorTime = "Nenhum", pontosT = 0;
  if (tabelaT.rows.length > 1) {
    vencedorTime = tabelaT.rows[1].cells[0].innerText;
    pontosT = tabelaT.rows[1].cells[1].innerText;
  }
  alert(`🏆 Vencedores:\n\n Participante: ${vencedorParticipante} (${pontosP} pontos)\n Time: ${vencedorTime} (${pontosT} pontos)`);
}
