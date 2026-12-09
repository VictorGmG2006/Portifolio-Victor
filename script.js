const frases = [
    "Programador Python e C++",
    "Desenvolvedor de Jogos",
    "Estudante de Ciência da Computação"
];

document.addEventListener("DOMContentLoaded", () => {
    // 1. INSERIR MENU EM TODAS AS PÁGINAS COM #menu
    const menuContainer = document.getElementById("menu");
    if (menuContainer) {
        menuContainer.innerHTML = `
            <header class="conteudo">
                <nav>
                    <a href="index.html">Início</a>
                    <a href="sobre_min.html">Sobre Mim</a>
                    <a href="habilidades.html">Habilidades</a>
                    <a href="hobby.html">Hobby</a>
                    <a href="projetos.html">Projetos</a>
                    <a href="contato.html">Contato</a>
                </nav>

                
            </header>
        `;
    }

    // 2. ANIMAÇÃO DE DIGITAÇÃO
    const elementoTexto = document.getElementById("texto-digitando");

    if (elementoTexto) {
        let indiceFrase = 0;
        let indiceLetra = 0;
        let apagando = false;

        function animarDigitacao() {
            const fraseAtual = frases[indiceFrase];

            if (apagando) {
                indiceLetra--;
            } else {
                indiceLetra++;
            }

            elementoTexto.textContent = fraseAtual.substring(0, indiceLetra);

            let velocidade = apagando ? 50 : 100;

            if (!apagando && indiceLetra === fraseAtual.length) {
                apagando = true;
                velocidade = 2000;
            } else if (apagando && indiceLetra === 0) {
                apagando = false;
                indiceFrase = (indiceFrase + 1) % frases.length;
                velocidade = 500;
            }

            setTimeout(animarDigitacao, velocidade);
        }

        animarDigitacao();
    }
});

const mensagemArea = document.getElementById('mensagem');
        const charCount = document.getElementById('char-count');

        mensagemArea.addEventListener('input', () => {
            charCount.textContent = mensagemArea.value.length;
        });