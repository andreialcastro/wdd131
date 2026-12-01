
const servicos = [
    {
        nome: "Limpeza e prevenção",
        descricao: "Cuidados para manter a saúde dos dentes e gengivas."
    },
    {
        nome: "Restaurações",
        descricao: "Tratamento para recuperar dentes afetados por cáries."
    },
    {
        nome: "Ortodontia",
        descricao: "Acompanhamento para alinhamento dos dentes e correção da mordida."
    }
];

const areaServicos = document.querySelector("#servicos");
const menuButton = document.querySelector("#menu-button");
const navMenu = document.querySelector("#nav-menu");
const anoAtual = document.querySelector("#anoatual");

function mostrarServicos() {
    if (areaServicos) {
        areaServicos.innerHTML = servicos.map((servico) => `
            <article>
                <h3>${servico.nome}</h3>
                <p>${servico.descricao}</p>
            </article>
        `).join("");
    }
}

function controlarMenu() {
    if (navMenu && menuButton) {
        const menuAberto = navMenu.classList.toggle("open");

        menuButton.textContent = menuAberto ? "×" : "☰";
        menuButton.setAttribute("aria-label",
            menuAberto ? "Fechar menu" : "Abrir menu");
        menuButton.setAttribute("aria-expanded", menuAberto);
    }
}

if (menuButton) {
    menuButton.addEventListener("click", controlarMenu);
}

if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
}

mostrarServicos();
