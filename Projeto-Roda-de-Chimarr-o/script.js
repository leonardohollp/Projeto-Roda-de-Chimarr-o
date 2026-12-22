const telaInicial = document.getElementById("tela-inicial");
const telaRoda = document.getElementById("tela-roda");
const telaConsultar = document.getElementById("tela-consultar");
const telaContador = document.getElementById("tela-contador");

const botaoIniciar = document.getElementById("botao-iniciar");
const botaoConsultar = document.getElementById("botao-consultar");
const botaoContador = document.getElementById("botao-contador");

// inicio da roda
const botaoVoltarRoda = document.getElementById("botao-voltar-roda");
const botaoVoltarRodaInicial = document.getElementById("botao-voltar-roda-inicial");
const botaoVoltarConsultar = document.getElementById("botao-voltar-consultar");
const botaoVoltarConsultarIcone = document.getElementById("botao-voltar-consultar-icone");
const botaoVoltarContador = document.getElementById("botao-voltar-contador");

const botaoPassarVez = document.getElementById("botao-passar-vez");

const botaoAdicionarRoda = document.getElementById("botao-adicionar-roda"); 
const janelaAdicionarRoda = document.getElementById("janela-adicionar-roda"); 

const janelaOpcoesRoda = document.getElementById("janela-opcoes-participante-pop-up"); 

const campoNomeRoda = document.getElementById("nome-participante-roda"); 
const botaoConfirmarRoda = document.getElementById("botao-confirmar-roda"); 
const botaoCancelarRoda = document.getElementById("botao-cancelar-roda");

const janelaPrimeiroParticipante = document.getElementById("janela-primeiro-participante");
const campoPrimeiroParticipante = document.getElementById("nome-primeiro-participante");
const botaoIniciarRoda = document.getElementById("botao-iniciar-roda");  

const botaoEncerrarRoda = document.getElementById("botao-encerrar-roda");

// fim primeira parte roda

let participantes = [];

let indiceAtual = 0;

let indiceCevador = null;

let indiceSelecionado = null;

let historicoRodas = JSON.parse(localStorage.getItem("historicoRodas")) || [];

// inicio segunda parte roda

const campoNome = document.getElementById("nome-participante"); 
const botaoAdicionar = document.getElementById("botao-adicionar");
const listaParticipantes = document.getElementById("lista-participantes");

const areaRoda = document.getElementById("area-roda");
const participantesRoda = document.getElementById("participantes-roda");

const botaoCancelarTemporizador = document.getElementById("botao-cancelar-temporizador");

const campoHoras = document.getElementById("horas");
const campoMinutos = document.getElementById("minutos");
const campoSegundos = document.getElementById("segundos");

const botaoIniciarTemporizador = document.getElementById("botao-iniciar-temporizador");

const tituloOpcoes = document.getElementById("titulo-opcoes-participante"); 
const botaoPromoverCevador = document.getElementById("botao-promover-cevador");
const botaoFecharOpcoes = document.getElementById("botao-fechar-opcoes");

const botaoRenomear = document.getElementById("botao-renomear");
const botaoRemover = document.getElementById("botao-remover");

const listaHistorico = document.getElementById("lista-historico");
// fim segunda parte roda



// truco par
const telaTrucoPar = document.getElementById("tela-truco-par");
const botaoTrucoPar = document.getElementById("botao-truco-par");
const voltarTiposTruco = document.getElementById("voltar-tipos-truco");

const exibicaoPontosMaragatos = document.getElementById("pontos-maragatos");
const exibicaoPontosChimangos = document.getElementById("pontos-chimangos");

const adicionarMaragatos = document.getElementById("adicionar-maragatos");
const removerMaragatos = document.getElementById("remover-maragatos");

const adicionarChimangos = document.getElementById("adicionar-chimangos");
const removerChimangos = document.getElementById("remover-chimangos");


const limitePontos = document.getElementById("limite-pontos");
const statusPartida = document.getElementById("status-partida");

const configuracaoPartida = document.getElementById("configuracao-partida");
const resultadoTrucoPar = document.getElementById("resultado-truco-par");
const botaoNovaPartidaTrucoPar = document.getElementById("nova-partida-truco-par");
//fim truco par



// Inicio do truco impar
const botaoVoltarRodaTrucoImpar = document.getElementById("botao-voltar-roda-truco-impar"); 
const botaoVoltarRodaInicialTrucoImpar = document.getElementById("botao-voltar-roda-inicial-truco-impar")
const botaoPassarVezJogador = document.getElementById("botao-passar-vez-jogador"); 

const botaoAdicionarRodaJogador = document.getElementById("botao-adicionar-roda-jogador"); 
const janelaAdicionarRodaJogador = document.getElementById("janela-adicionar-roda-jogador"); 


const telaTrucoImpar = document.getElementById("tela-truco-impar");
const botaoTrucoImpar = document.getElementById("botao-truco-impar");
 
const janelaOpcoesRodaJogador = document.getElementById("janela-opcoes-jogador-pop-up"); 

const campoNomeJogador = document.getElementById("nome-jogador");
const botaoConfirmarRodaJogador = document.getElementById("botao-confirmar-roda-jogador");  
const botaoCancelarRodaTrucoImpar = document.getElementById("botao-cancelar-roda-truco-impar"); 

const janelaPrimeiroParticipanteTrucoImpar = document.getElementById("janela-primeiro-participante-truco-impar");

const campoPrimeiroParticipanteTrucoImpar = document.getElementById("nome-primeiro-participante-truco-impar");
const botaoIniciarRodaTrucoImpar = document.getElementById("botao-iniciar-roda-truco-impar"); 

const botaoEncerrarRodaTrucoImpar  = document.getElementById("botao-encerrar-roda-truco-impar"); 
// fim primeira parte truco impar

let participantesTrucoImpar = [];

let indiceAtualTrucoImpar = 0;

let indiceMaoTrucoImpar = null;

let indiceSelecionadoTrucoImpar = null;


// inicio segunda parte truco impar
const campoNomeRodaJogador = document.getElementById("nome-jogador-roda"); 
const botaoAdicionarJogador = document.getElementById("botao-adicionar-jogador"); 
const listaJogadores = document.getElementById("lista-jogadores");

const areaRodaJogadores = document.getElementById("area-roda-jogadores"); 
const participantesRodaJogadores = document.getElementById("jogadores-roda"); 

const tituloOpcoesJogador = document.getElementById("titulo-opcoes-jogador"); 

const botaoPromoverMao = document.getElementById("botao-promover-mao"); 
const botaoFecharOpcoesJogador = document.getElementById("botao-fechar-opcoes-jogador"); 

const botaoRenomearJogador = document.getElementById("botao-renomear-jogador"); 
const botaoRemoverJogador = document.getElementById("botao-remover-jogador"); 

// fim segunda parte truco impar

let partidaEncerrada = false;
let pontosMaragatos = 0;
let pontosChimangos = 0;

let intervaloTemporizador = null;
let segundosRestantes = 0;

function atualizarRoda() {

    participantesRoda.innerHTML = "";

    const centroX = areaRoda.clientWidth / 2;
    const centroY = areaRoda.clientHeight / 2;

    const raio = areaRoda.clientWidth * 0.36;

    participantes.forEach(function(nome, indice){
       
        const angulo = (2* Math.PI * indice / participantes.length) - Math.PI / 2;

        const x = centroX + raio * Math.cos(angulo);
        const y = centroY + raio * Math.sin(angulo);

        const pessoa = document.createElement("div");

        pessoa.className = "participante-roda";
        pessoa.textContent = nome;

        if (indice === indiceCevador)
        {
          pessoa.classList.add("cevador");
        }

        if (indice === indiceCevador)
        {
            const identificaoCevador = document.createElement("img");
            identificaoCevador.src = "cavalo_icone.png";
            identificaoCevador.alt = "Cevador";
            identificaoCevador.className = "icone-cevador";
            pessoa.appendChild(identificaoCevador);
        }

        if (indice === indiceAtual)
        {
            pessoa.classList.add("participante-atual");
        }
        
 
        

        pessoa.addEventListener("click", function(){
             indiceSelecionado = indice;
             
             tituloOpcoes.textContent = nome;

             janelaOpcoesRoda.classList.remove("oculta");
        });

        pessoa.style.left = x + "px";
        pessoa.style.top = y + "px";

        participantesRoda.appendChild(pessoa);

        

    });
}

function atualizarRodaJogadores()
{
    participantesRodaJogadores.innerHTML = "";

    const centroX = areaRodaJogadores.clientWidth / 2;
    const centroY = areaRodaJogadores.clientHeight / 2;

    const raio = areaRodaJogadores.clientWidth * 0.36;

    participantesTrucoImpar.forEach(function(nome,indice)
    {
        const angulo = (2 * Math.PI * indice / participantesTrucoImpar.length) - Math.PI / 2;

        const x = centroX + raio * Math.cos(angulo);
        const y = centroY + raio * Math.sin(angulo);

        const jogador = document.createElement("div");

        jogador.className = "jogador-roda";
        jogador.textContent = nome;

        if (indice === indiceMaoTrucoImpar)
        {
          jogador.classList.add("mao");
        }

        if (indice === indiceMaoTrucoImpar)
        {
           const identificaoMao = document.createElement("img");
           identificaoMao.src = "cavalo_icone.png";
           identificaoMao.alt = "Mao";
           identificaoMao.className = "icone-mao";
           jogador.appendChild(identificaoMao);
        }
        
        if (indice === indiceAtualTrucoImpar)
        {
          jogador.classList.add("jogador-atual");
        }
        
        jogador.addEventListener("click", function()
        {
            indiceSelecionadoTrucoImpar = indice;

            tituloOpcoesJogador.textContent = nome;

            janelaOpcoesRodaJogador.classList.remove("oculta");
        });

        jogador.style.left = x + "px";
        jogador.style.top = y + "px";

        participantesRodaJogadores.appendChild(jogador);
    });

}

function mostrarTela(telaEscolhida)
{
    telaInicial.classList.add("oculta");
    telaRoda.classList.add("oculta");
    telaConsultar.classList.add("oculta");
    telaContador.classList.add("oculta");
    telaTrucoPar.classList.add("oculta");
    telaTrucoImpar.classList.add("oculta");

    telaEscolhida.classList.remove("oculta");
}


function adicionarParticipante() {
    
    const nome = campoNome.value.trim();

    if (nome === "")
    {
        alert("Digite o nome de um participante");
        return;
    }

    participantes.push(nome);

    atualizarListaParticipantes();

    atualizarRoda();

    campoNome.value = "";
}

function adicionarJogador() {
    
    const nome = campoNomeRodaJogador.value.trim();

    if (nome === "")
    {
        alert("Digite o nome de um participante");
        return;
    }

    participantesTrucoImpar.push(nome);

    atualizarListaJogadoresTrucoImpar();

    atualizarRodaJogadores();

    campoNomeRodaJogador.value = "";
}

function atualizarListaParticipantes() 
{

    listaParticipantes.innerHTML = "";

    participantes.forEach(function(nome, indice){
        const novoParticipante = document.createElement("li");

        novoParticipante.textContent = nome;


        listaParticipantes.appendChild(novoParticipante);
    });
}

function atualizarListaJogadoresTrucoImpar()
{

    listaJogadores.innerHTML = "";

    participantesTrucoImpar.forEach(function(nome, indice){
      const novoJogador = document.createElement("li");

      novoJogador.textContent = nome;

      listaJogadores.appendChild(novoJogador);

    });
}

function formatarTempo(segundos)
{
  const horas = Math.floor(segundos/3600);

  const minutos = Math.floor((segundos % 3600) / 60);

  const segundosFinais = segundos % 60;

  return String(horas).padStart (2, "0") + ":" + String(minutos).padStart (2, "0") +  ":" + String(segundosFinais).padStart (2, "0");
}

function atualizarCamposTempo(segundos){
  const tempo = formatarTempo(segundos).split(":");

  campoHoras.value =  Number(tempo[0]);
  campoMinutos.value =  Number(tempo[1]);
  campoSegundos.value =  Number(tempo[2]);
}

function iniciarTemporizador () 
{

  if(participantes.length === 0)
  {
    alert("Como tu vai cobrar, se não em ninguém na roda? Adicione um cupinxa!");
    return;
  }
  const horas = Number(campoHoras.value);
  const minutos = Number(campoMinutos.value);
  const segundos = Number(campoSegundos.value);

  segundosRestantes = horas * 3600 + minutos * 60 + segundos;

  if (segundosRestantes <= 0)
  {
    alert("informe um tempo maior que zero!");
    return;
  }

  clearInterval(intervaloTemporizador);

  
  atualizarCamposTempo(segundosRestantes);

  intervaloTemporizador = setInterval(function (){
     segundosRestantes--;

     atualizarCamposTempo(segundosRestantes);

     if (segundosRestantes <=0)
      {
        encerrarTemporizador();
      }

  }, 1000);
}

function encerrarTemporizador() 
{
   clearInterval(intervaloTemporizador);

   intervaloTemporizador = null;

   segundosRestantes = 0;

   atualizarCamposTempo(0);

   const nome = participantes[indiceAtual];

   alert(nome + " tá rateando!");
}

function cancelarTemporizador() 
{
   clearInterval(intervaloTemporizador);

   intervaloTemporizador = null;

   segundosRestantes = 0;

   atualizarCamposTempo(0);

}

function atualizarPlacarTrucoPar() {
    exibicaoPontosMaragatos.textContent = pontosMaragatos;
    exibicaoPontosChimangos.textContent = pontosChimangos;
}

function salvarEstadoTrucoPar()
{
  const estado = {
    pontosMaragatos: pontosMaragatos,
    pontosChimangos: pontosChimangos,
    limite: limitePontos.value,
    partidaEncerrada: partidaEncerrada
  };

  localStorage.setItem("estadoTrucoPar", JSON.stringify(estado));
}

function carregarEstadoTrucoPar()
{
  const estadoSalvo = localStorage.getItem("estadoTrucoPar");

  if (estadoSalvo === null)
  {
    return;
  }

  const estado = JSON.parse(estadoSalvo);

  pontosMaragatos = estado.pontosMaragatos ?? 0;
  pontosChimangos = estado.pontosChimangos ?? 0;
  limitePontos.value = estado.limite ?? "15";
  partidaEncerrada = estado.partidaEncerrada ?? false;

  atualizarPlacarTrucoPar();

  if (partidaEncerrada)
  {
    verificarFimPartida();
  }
  else
  {
    limitePontos.disabled = pontosMaragatos > 0 || pontosChimangos > 0;

    statusPartida.textContent = "Bah tchê, acabemo só nos " + limitePontos.value + "pontos";
  }
}

function verificarFimPartida() {
    const limite = Number(limitePontos.value);

    let vencedor = null;

    if (pontosMaragatos >= limite) {
        vencedor = "Maragatos";
    } else if (pontosChimangos >= limite) {
        vencedor = "Chimangos";
    }

    if (vencedor === null) {
        return;
    }

    partidaEncerrada = true;

    statusPartida.textContent = vencedor + " venceram a partida!";
    resultadoTrucoPar.textContent = "🏆 " + vencedor + " venceram!";
    botaoNovaPartidaTrucoPar.classList.remove("oculta");

    document.getElementById("equipe-maragatos").classList.toggle("equipe-vencedora", vencedor === "Maragatos");
    document.getElementById("equipe-chimangos").classList.toggle("equipe-vencedora", vencedor === "Chimangos");

    adicionarMaragatos.disabled = true;
    removerMaragatos.disabled = true;
    adicionarChimangos.disabled = true;
    removerChimangos.disabled = true;
    limitePontos.disabled = true;

    salvarEstadoTrucoPar();
}

function adicionarPonto(equipe) {
    if (partidaEncerrada) {
        return;
    }

    if (equipe === "maragatos") {
        pontosMaragatos++;
    } else {
        pontosChimangos++;
    }

    limitePontos.disabled = true;

    atualizarPlacarTrucoPar();
    verificarFimPartida();
    salvarEstadoTrucoPar();
}

function removerPonto(equipe) {
    if (partidaEncerrada) {
        return;
    }

    if (equipe === "maragatos" && pontosMaragatos > 0) {
        pontosMaragatos--;
    } else if (equipe === "chimangos" && pontosChimangos > 0) {
        pontosChimangos--;
    }

    atualizarPlacarTrucoPar();
    salvarEstadoTrucoPar();
}

limitePontos.addEventListener("change", function(){
   statusPartida.textContent = "Bah tchê, acabemo só nos " + limitePontos.value + "pontos";
   salvarEstadoTrucoPar();
});

adicionarMaragatos.addEventListener("click", function() {
    adicionarPonto("maragatos");
});

removerMaragatos.addEventListener("click", function() {
    removerPonto("maragatos");
});

adicionarChimangos.addEventListener("click", function() {
    adicionarPonto("chimangos");
});

removerChimangos.addEventListener("click", function() {
    removerPonto("chimangos");
});

botaoIniciar.addEventListener("click", function(){
  mostrarTela(telaRoda);
   
  if (participantes.length >= 1)
  {
    janelaPrimeiroParticipante.classList.add("oculta");
    campoPrimeiroParticipante.focus();
    return;
  }
  
  janelaPrimeiroParticipante.classList.remove("oculta");
  campoPrimeiroParticipante.focus();

});

botaoConsultar.addEventListener("click", function(){
  atualizarHistorico();
  mostrarTela(telaConsultar);
});

botaoContador.addEventListener("click", function(){
  mostrarTela(telaContador);
});

botaoVoltarRoda.addEventListener("click", function(){
  mostrarTela(telaInicial);
});  

botaoVoltarRodaInicial.addEventListener("click", function(){
  mostrarTela(telaInicial);
});  

botaoVoltarRodaTrucoImpar.addEventListener("click", function(){
  mostrarTela(telaContador);
});

botaoVoltarRodaInicialTrucoImpar.addEventListener("click", function(){
  mostrarTela(telaContador);
});

botaoVoltarConsultar.addEventListener("click", function(){
  mostrarTela(telaInicial);
});

botaoVoltarConsultarIcone.addEventListener("click", function(){
  mostrarTela(telaInicial);
});

botaoVoltarContador.addEventListener("click", function(){
  mostrarTela(telaInicial);
});

botaoTrucoPar.addEventListener("click", function(){
mostrarTela(telaTrucoPar);
});

botaoTrucoImpar.addEventListener ("click", function(){
   mostrarTela(telaTrucoImpar);
  janelaPrimeiroParticipanteTrucoImpar.classList.remove("oculta");
  campoPrimeiroParticipanteTrucoImpar.focus();
});

voltarTiposTruco.addEventListener("click", function(){
     telaTrucoPar.classList.add("oculta");
     telaContador.classList.remove("oculta");
});

botaoAdicionar.addEventListener("click", adicionarParticipante);

botaoAdicionarJogador.addEventListener("click", adicionarJogador);

botaoPassarVez.addEventListener("click", function(){
  
    
  if(participantes.length === 0)
  {
    return;
  }

  indiceAtual = (indiceAtual + 1) % participantes.length;

  const nomeProximo = participantes[indiceAtual];
  const vezAtual = alert("Passada a vez para " + nomeProximo);

  atualizarRoda();
});

botaoPassarVezJogador.addEventListener("click", function(){

     if(participantesTrucoImpar.length === 0)
     {
      return;
     }

     indiceAtualTrucoImpar = (indiceAtualTrucoImpar + 1) % participantesTrucoImpar.length;

     const nomeProximo = participantesTrucoImpar[indiceAtualTrucoImpar];

     atualizarRodaJogadores();
});

botaoIniciarTemporizador.addEventListener("click", iniciarTemporizador);

botaoCancelarTemporizador.addEventListener("click", cancelarTemporizador);

botaoAdicionarRoda.addEventListener("click", function(){
 janelaAdicionarRoda.classList.remove("oculta");
 campoNomeRoda.focus();
});

botaoAdicionarRodaJogador.addEventListener("click", function(){
 janelaAdicionarRodaJogador.classList.remove("oculta");
 campoNomeRodaJogador.focus();
});

botaoConfirmarRoda.addEventListener("click", function(){
  const nome = campoNomeRoda.value.trim();

  if(nome === "")
  {
    alert("Digite o nome de um participante");
    return;
  }

  participantes.push(nome);

  atualizarListaParticipantes();
  atualizarRoda();

  campoNomeRoda.value = "";

  janelaAdicionarRoda.classList.add("oculta");
});

botaoConfirmarRodaJogador.addEventListener("click", function(){
   const nome = campoNomeRodaJogador.value.trim();

   if (nome === "")
   {
    alert("Digite o nome de um jogador");
    return;
   }
   participantesTrucoImpar.push(nome);

   atualizarListaJogadoresTrucoImpar();
   atualizarRodaJogadores();

   campoNomeRodaJogador.value = "";
   janelaAdicionarRodaJogador.classList.add("oculta");
});

botaoCancelarRoda.addEventListener("click", function(){
   campoNomeRoda.value = "";
   janelaAdicionarRoda.classList.add("oculta");

}); 

botaoCancelarRodaTrucoImpar.addEventListener("click", function(){
   campoNomeRodaJogador.value = "";
   janelaAdicionarRodaJogador.classList.add("oculta");

}); 

botaoFecharOpcoes.addEventListener("click", function(){
        janelaOpcoesRoda.classList.add("oculta");
        indiceSelecionado = null;
});

botaoFecharOpcoesJogador.addEventListener("click", function(){
        janelaOpcoesRodaJogador.classList.add("oculta");
        indiceSelecionadoTrucoImpar = null;
});

botaoRenomear.addEventListener("click", function(){

   const nomeAtual = participantes[indiceSelecionado];

   const novoNome = prompt("Digite o novo nome:", nomeAtual);

   if (novoNome === null)
   {
    return;
   }

   if (novoNome.trim() === "")
   {
    alert("O nome não pode ficar vazio!");
    return;
   }

   participantes[indiceSelecionado] = novoNome.trim();

   atualizarListaParticipantes();
   atualizarRoda();

   janelaOpcoesRoda.classList.add("oculta");

   indiceSelecionado = null;

});

botaoRenomearJogador.addEventListener("click", function(){

   const nomeAtual = participantesTrucoImpar[indiceSelecionadoTrucoImpar];

   const novoNome = prompt("Digite o novo nome:", nomeAtual);

   if (novoNome === null)
   {
    return;
   }

   if (novoNome.trim() === "")
   {
    alert("O nome não pode ficar vazio!");
    return;
   }

   participantesTrucoImpar[indiceSelecionadoTrucoImpar] = novoNome.trim();

   atualizarListaJogadoresTrucoImpar();
   atualizarRodaJogadores();

   janelaOpcoesRodaJogador.classList.add("oculta");

   indiceSelecionadoTrucoImpar = null;

});

botaoPromoverCevador.addEventListener("click", function(){
     indiceCevador = indiceSelecionado;

     atualizarRoda();

     janelaOpcoesRoda.classList.add("oculta");

     indiceSelecionado = null;
});

botaoPromoverMao.addEventListener("click", function(){
     indiceMaoTrucoImpar = indiceSelecionadoTrucoImpar;

     atualizarRodaJogadores();

     janelaOpcoesRodaJogador.classList.add("oculta");

     indiceSelecionadoTrucoImpar = null;
});

botaoRemover.addEventListener("click",function(){
      const nome = participantes[indiceSelecionado];

      const desejaRemover = confirm(nome + "vai largar?");

      if (desejaRemover === false)
      {
        return;
      }

      const indiceRemovido = indiceSelecionado;

      participantes.splice(indiceRemovido, 1);

      if (participantes.length === 0)
      {
        indiceAtual = 0;
        indiceCevador = null;
      }
      else
      {
        if (indiceRemovido < indiceAtual)
        {
          indiceAtual--;

        }
        else if (indiceRemovido === indiceAtual)
        {
          indiceAtual = indiceAtual % participantes.length;
        }

        if (indiceRemovido == indiceCevador)
        {
          indiceCevador = null;
        }
        else if (indiceRemovido < indiceCevador)
        {
          indiceCevador--;
        }
      }

      indiceSelecionado = null;

      atualizarListaParticipantes();
      atualizarRoda();

      janelaOpcoesRoda.classList.add("oculta");

});

botaoRemoverJogador.addEventListener("click",function(){
      const nome = participantesTrucoImpar[indiceSelecionadoTrucoImpar];

      const desejaRemover = confirm(nome + "vai largar?");

      if (desejaRemover === false)
      {
        return;
      }

      const indiceRemovido = indiceSelecionadoTrucoImpar;

      participantesTrucoImpar.splice(indiceRemovido, 1);

      if (participantesTrucoImpar.length === 0)
      {
        indiceAtualTrucoImpar = 0;
        indiceMaoTrucoImpar = null;
      }
      else
      {
        if (indiceRemovido < indiceAtualTrucoImpar)
        {
          indiceAtualTrucoImpar--;

        }
        else if (indiceRemovido === indiceAtualTrucoImpar)
        {
          indiceAtualTrucoImpar = indiceAtualTrucoImpar % participantesTrucoImpar.length;
        }

        if (indiceRemovido == indiceMaoTrucoImpar)
        {
          indiceMaoTrucoImpar = null;
        }
        else if (indiceRemovido < indiceMaoTrucoImpar)
        {
          indiceMaoTrucoImpar--;
        }
      }

      indiceSelecionadoTrucoImpar = null;

      atualizarListaJogadoresTrucoImpar();
      atualizarRodaJogadores();

      janelaOpcoesRodaJogador.classList.add("oculta");

});

window.addEventListener("rezise", function(){
     atualizarRoda();
     atualizarRodaJogadores();
});

botaoIniciarRoda.addEventListener("click",function(){
  const nome = campoPrimeiroParticipante.value.trim();

  if (nome === "")
  {
    alert("Digite o nome do primeiro participante");
    return;
  }

  participantes = [nome];

  indiceAtual = 0;
  indiceCevador = null;

  atualizarListaParticipantes();
  atualizarRoda();

  campoPrimeiroParticipante.value = "";

  janelaPrimeiroParticipante.classList.add("oculta");
});

botaoIniciarRodaTrucoImpar.addEventListener("click",function(){
      const nome = campoPrimeiroParticipanteTrucoImpar.value.trim();

      if (nome === "")
      {
        alert("Digite o nome do primeiro Jogador");
        return;
      }

      participantesTrucoImpar = [nome];

      indiceAtualTrucoImpar = 0;
      indiceMaoTrucoImpar = null;
      
      atualizarListaJogadoresTrucoImpar()
      atualizarRodaJogadores();
       
      campoPrimeiroParticipanteTrucoImpar.value = "";

      janelaPrimeiroParticipanteTrucoImpar.classList.add("oculta");
});

botaoEncerrarRoda.addEventListener("click", function(){

   const desejaEncerrar = confirm("Deseja realmente encerrar esta roda?");

   if(desejaEncerrar === false)
   {
    return;
   }

   salvarRoda();

   participantes = [];

   indiceAtual = 0;
   indiceCevador = null;
   indiceSelecionado = null;

   atualizarListaParticipantes();
   atualizarRoda();

   mostrarTela(telaInicial);
});

botaoEncerrarRodaTrucoImpar.addEventListener("click", function(){

   const desejaEncerrar = confirm("Deseja realmente encerrar esta roda?");

   if(desejaEncerrar === false)
   {
    return;
   }

   salvarRodaTrucoImpar();

   participantesTrucoImpar = [];

   indiceAtualTrucoImpar = 0;
   indiceMaoTrucoImpar = null;
   indiceSelecionadoTrucoImpar = null;

   atualizarListaJogadoresTrucoImpar();
   atualizarRodaJogadores();

   mostrarTela(telaInicial);
});

botaoNovaPartidaTrucoPar.addEventListener("click", function() {
    pontosMaragatos = 0;
    pontosChimangos = 0;
    partidaEncerrada = false;

    statusPartida.textContent = "Escolha se é 15 ou 30.";
    resultadoTrucoPar.textContent = "";

    limitePontos.disabled = false;
    limitePontos.value = "15";

    adicionarMaragatos.disabled = false;
    removerMaragatos.disabled = false;
    adicionarChimangos.disabled = false;
    removerChimangos.disabled = false;

    botaoNovaPartidaTrucoPar.classList.add("oculta");

    document.getElementById("equipe-maragatos").classList.remove("equipe-vencedora");
    document.getElementById("equipe-chimangos").classList.remove("equipe-vencedora");

    atualizarPlacarTrucoPar();
    salvarEstadoTrucoPar();
});

carregarEstadoTrucoPar();

function salvarRoda() {
   const novaRoda = {
     tipo: "chimarrao",
     data: new Date().toLocaleString("pt-BR"),
     participantes: [...participantes],
     indiceAtual: indiceAtual,
     indiceCevador: indiceCevador
   };

   historicoRodas.push(novaRoda);

   localStorage.setItem("historicoRodas", JSON.stringify(historicoRodas));
}

function salvarRodaTrucoImpar() {
   const novaRoda = {
     tipo: "truco-impar",
     data: new Date().toLocaleString("pt-BR"),
     participantesTrucoImpar: [...participantesTrucoImpar],
     indiceAtualTrucoImpar: indiceAtualTrucoImpar,
     indiceMaoTrucoImpar: indiceMaoTrucoImpar
   };

   historicoRodas.push(novaRoda);

   localStorage.setItem("historicoRodas", JSON.stringify(historicoRodas));
}

function atualizarHistorico() {
    listaHistorico.innerHTML = "";

    if (historicoRodas.length === 0) {
        listaHistorico.textContent = "Nenhuma roda foi registrada ainda";
        return;
    }

    historicoRodas.forEach(function(roda, indice) {
        const registro = document.createElement("div");
        registro.id = "registro-rodas-anteriores";

        const ehTrucoImpar = roda.tipo === "truco-impar" || Array.isArray(roda.participantesTrucoImpar);

        const participantesSalvos = roda.participantes || roda.participantesTrucoImpar || [];

        const titulo = document.createElement("h3");
        titulo.textContent = ehTrucoImpar
            ? "Roda de Truco Ímpar " + (indice + 1)
            : "Roda de Chimarrão " + (indice + 1);
        titulo.id = "titulo-rodas-anteriores";

        const data = document.createElement("p");
        data.textContent = "Data: " + roda.data;
        data.id = "data-rodas-anteriores";

        const nomes = document.createElement("p");
        nomes.textContent = "Participantes: " + participantesSalvos.join(", ");
        nomes.id = "nomes-rodas-anteriores";

        const botaoRecarregar = document.createElement("button");
        botaoRecarregar.textContent = "Recarregar roda";
        botaoRecarregar.id = "botao-recarregar-roda";

        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir roda";
        botaoExcluir.id = "botao-excluir-roda";

        botaoExcluir.addEventListener("click", function() {
            const desejaExcluir = confirm("Bah tchê, não vai mais matear com os cupinxa?");

            if (desejaExcluir === false) {
                return;
            }

            historicoRodas.splice(indice, 1);

            localStorage.setItem("historicoRodas", JSON.stringify(historicoRodas));

            atualizarHistorico();
        });

        botaoRecarregar.addEventListener("click", function() {
            recarregarRoda(indice);
        });

        registro.appendChild(titulo);
        registro.appendChild(data);
        registro.appendChild(nomes);
        registro.appendChild(botaoRecarregar);
        registro.appendChild(botaoExcluir);

        listaHistorico.appendChild(registro);
    });
}

function recarregarRoda(indice) {
    const rodaEScolhida = historicoRodas[indice];

    const desejaRecarregar = confirm("Mais uma rodada de chimas?");

    if (desejaRecarregar === false)
    {
        return;
    }

    const ehTrucoImpar = rodaEScolhida.tipo === "truco-impar" || Array.isArray(rodaEScolhida.participantesTrucoImpar);
    
    if(ehTrucoImpar)
    {
      participantesTrucoImpar = [...(rodaEScolhida.participantes || rodaEScolhida.participantesTrucoImpar || [])];

      indiceAtualTrucoImpar = rodaEScolhida.indiceAtual ?? rodaEScolhida.indiceAtualTrucoImpar ?? 0;

      indiceMaoTrucoImpar = rodaEScolhida.indiceCevador ?? rodaEScolhida.indiceMaoTrucoImpar ?? null;

      indiceSelecionadoTrucoImpar = null;

      atualizarListaJogadoresTrucoImpar();

      janelaPrimeiroParticipanteTrucoImpar.classList.add("oculta");

      mostrarTela(telaTrucoImpar);

      requestAnimationFrame(function(){
          atualizarRodaJogadores();
      });

      return;
    }
    participantes = [...(rodaEScolhida.participantes || [])];

    indiceAtual = rodaEScolhida.indiceAtual ?? 0;
    indiceCevador = rodaEScolhida.indiceCevador ?? null;
    indiceSelecionado = null;

    atualizarListaParticipantes();

    mostrarTela(telaRoda);

    requestAnimationFrame(function(){botao-promover-mao
          atualizarRoda();
    });
}


