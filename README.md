# Roda de Chimarrão

Estamos no início do processo, ainda tem muito a ser inserido. A ideia é criar um gerenciador de rodas de chimarrão. Criar, consultar, gerir todo o processo da roda do chimas. 
Por enquanto ele funciona pela web, e mais para frente, será feito em Flutter para tentar criar um aplicativo.

## Funcionalidades

- [x] **Roda interativa de participantes:** A cada incremento de participantes, ele são posicionados de maneira circular automaticamente, seguindo o sentido horário para passar a vez do chimarrão. 
- [x] **Gestão de participantes:** Ao iniciar uma roda, é obrigatório inserir alguém. Para inserir mais pessoas, clica-se no meio da roda. Ao adicionar alguém deve-se inserir um nome. Ao clicar nos participantes é possível "Remover", "Renomear" e "Promover a cevador".
- [x] **Destaque do cevador:** O "Cevador" é quem fez o chimarrão, e normalmente é quem enche a cuia. Essa indentificação ocorre para termos noção para quem entregar a cuia ao terminarmos.
- [x] **Controle de vez:** Ao terminar o chimarrão, é possível passar a vez, e uma alerta na tela mostra quem receberá a cuia.
- [x] **Temporizador da mateada:** Para aqueles que são demorados ao tomar o chimarrão, você pode definir um contador, que ao terminar mostra uma mensagem. Te lembrando de cobrar a pessoa que está com a cuia.
- [x] **Histórico com `localStorage`:** Por enquanto, não tem banco de dados, então é salvo localmente, o que permite consular, recarregar e salvar rodas já feitas anteriormente. É uma feature interessante se tu tem um grupo que toma chimarrão frequentemente.
- [x] **Contador de Truco Par:** Foi implementado, o contador serve para gerir os pontos do truco. Está sofrendo melhorias (assim como todo o resto)
- [x] **Contador de Truco Ímpar:** Foi implementado, o contador serve para gerir os pontos do truco. Ainda não está finalizado
## Tecnologias

- **Estrutura:** HTML5 (`index.html`)
- **Estilização:** CSS3 com variáveis CSS (`:root`) e layout responsivo (`style.css`)
- **Comportamento e Estado:** JavaScript Vanilla (ES6+), manipulação do DOM e `localStorage` (`script.js`)
- **Assets:** `cavalo_icone.png`
- **Para vir:** Banco de dados SQL, Flutter, e mais

## Como Executar

### Pré-requisitos
- Um navegador web moderno (Chrome, Firefox, Edge, etc.).
- *(Opcional)* Servidor local simples (como VS Code Live Server ou Python `http.server`) caso prefira rodar via HTTP em vez de abrir o arquivo diretamente.

### Passo a passo

```bash
# 1. Clone o repositório
git clone [https://github.com/leonardohollp/Projeto-Roda-de-Chimarr-o.git](https://github.com/leonardohollp/Projeto-Roda-de-Chimarr-o.git)

# 2. Acesse a pasta do projeto
cd Projeto-Roda-de-Chimarr-o

# 3. Abra o index.html no navegador (ou sirva a pasta localmente)
botão direito dentro do arquivo "index.html", opção "Open with Live Server".
```
Ainda tem muita coisa para mudar e fazer, se der tudo certo, vai ser possível fazer o download e utilizar em celulares.
