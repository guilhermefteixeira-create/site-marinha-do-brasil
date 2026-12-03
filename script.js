let atual = 0;
const slides = document.querySelectorAll(".slide");

function mostrarSlide() {
    slides.forEach(slide => slide.classList.remove("ativo"));
    slides[atual].classList.add("ativo");
}

function mudarSlide(direcao) {
    atual = (atual + direcao + slides.length) % slides.length;
    mostrarSlide();
}

function irParaSlide(numero) {
    atual = numero;
    mostrarSlide();
}

setInterval(() => mudarSlide(1), 5000);

// Catálogo oficial dos meios navais
const catalogoMarinha = [
    "Navios-aeródromo e multipropósito",
    "Fragatas",
    "Corvetas",
    "Submarinos",
    "Navios-patrulha oceânicos",
    "Navios-patrulha costeiros",
    "Navios-patrulha fluviais",
    "Navios de apoio oceânico",
    "Navios de apoio logístico fluvial",
    "Navios-doca multipropósito",
    "Navios de desembarque",
    "Navios de transporte fluvial",
    "Navios-tanque",
    "Navios-escola",
    "Navios-veleiros",
    "Navios de assistência hospitalar",
    "Navios polares",
    "Navios oceanográficos",
    "Navios hidroceanográficos",
    "Navios de pesquisa",
    "Navios hidrográficos balizadores",
    "Navios de socorro submarino",
    "Navios-varredores",
    "Navios auxiliares",
    "Rebocadores",
    "Avisos hidroceanográficos",
    "Avisos de instrução",
    "Avisos de apoio costeiro",
    "Embarcações de desembarque",
    "Demais meios navais cadastrados"
];

const catalogoPorNavio = {
    "Atlântico (A140)": 1,
    "Defensora (F41)": 2,
    "Riachuelo (S40)": 4,
    "Amazonas (P120)": 5,
    "Vital de Oliveira (H39)": 20,
    "Brasil (U27)": 14,
    "Niterói (F40)": 2,
    "Independência (F44)": 2,
    "Humaitá (S41)": 4,
    "Apa (P121)": 5,
    "Almirante Graça Aranha (H34)": 19,
    "Guanabara (U14)": 14,
    "Doca de Desembarque Ceará (G30)": 11,
    "Barroso (V34)": 3,
    "Tonelero (S42)": 4,
    "Macaé (P70)": 5,
    "Ouro Branco (G10)": 24,
    "Almirante Saldanha (H22)": 14,
    "Tenente Maximiano (H41)": 8,
    "Liberal (F43)": 2,
    "Almirante Karam (S43)": 4,
    "Bocaina (P62)": 6,
    "Garnier Sampaio (H37)": 19,
    "Almirante Barroso (U20)": 14,
    "Almirante Gastão Motta (H29)": 19,
    "Inhaúma (V16)": 3,
    "Tupi (S30)": 4,
    "Bracuí (P72)": 6,
    "Cruzador do Sul (H38)": 18,
    "Marajó (G27)": 12
};

function formatarCatalogo(numero) {
    return `${String(numero).padStart(2, "0")}. ${catalogoMarinha[numero - 1]}`;
}

// Ampliação dos cartões ao clicar
const cards = document.querySelectorAll(".card");

const modalZoom = document.createElement("div");
modalZoom.className = "card-modal";
modalZoom.setAttribute("aria-hidden", "true");
// Estrutura ampliada do modal
modalZoom.innerHTML = `
    <div class="card-modal-conteudo" role="dialog" aria-modal="true" aria-label="Ficha detalhada da embarcação">
        <button class="card-modal-fechar" type="button" aria-label="Fechar">&times;</button>
        <div class="card-modal-visual">
            <img class="card-modal-imagem" src="" alt="">
        </div>
        <div class="card-modal-info">
            <span class="card-modal-prefixo">Meio naval da Marinha do Brasil</span>
            <h3></h3>
            <p class="card-modal-descricao"></p>
            <div class="card-modal-dados">
                <div>
                    <small>Categoria naval</small>
                    <span class="card-modal-tipo"></span>
                </div>
                <div>
                    <small>Função principal</small>
                    <span class="card-modal-funcao"></span>
                </div>
                <div>
                    <small>Missão típica</small>
                    <span class="card-modal-missao"></span>
                </div>
                <div>
                    <small>Destaque operacional</small>
                    <span class="card-modal-destaque"></span>
                </div>
            </div>
            <strong class="card-modal-catalogo"></strong>
        </div>
    </div>
`;
document.body.appendChild(modalZoom);

const modalImagem = modalZoom.querySelector(".card-modal-imagem");
const modalTitulo = modalZoom.querySelector(".card-modal-info h3");
const modalDescricao = modalZoom.querySelector(".card-modal-descricao");
const modalTipo = modalZoom.querySelector(".card-modal-tipo");
const modalFuncao = modalZoom.querySelector(".card-modal-funcao");
const modalMissao = modalZoom.querySelector(".card-modal-missao");
const modalDestaque = modalZoom.querySelector(".card-modal-destaque");
const modalCatalogo = modalZoom.querySelector(".card-modal-catalogo");
const botaoFechar = modalZoom.querySelector(".card-modal-fechar");

function fecharZoom() {
    modalZoom.classList.remove("ativo");
    modalZoom.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-aberto");
}

cards.forEach(card => {
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");

    const titulo = card.querySelector("h3").textContent;
    const numeroCatalogo = catalogoPorNavio[titulo] || 30;

    const elementoCatalogo = document.createElement("small");
    elementoCatalogo.className = "card-catalogo";
    elementoCatalogo.textContent = formatarCatalogo(numeroCatalogo);
    card.querySelector(".card-info").appendChild(elementoCatalogo);

    card.addEventListener("click", () => {
        const imagem = card.querySelector("img");
        modalImagem.src = imagem.src;
        modalImagem.alt = imagem.alt;
        modalTitulo.textContent = titulo;
        modalDescricao.textContent = card.querySelector(".card-info p").textContent;
        modalTipo.textContent = card.querySelector(".card-info span").textContent;
        modalCatalogo.textContent = formatarCatalogo(numeroCatalogo);

        const tipoNavio = card.querySelector(".card-info span").textContent;
        const informacoes = informacoesPorTipo[tipoNavio] || {};

        modalFuncao.textContent = informacoes.funcao || "";
        modalMissao.textContent = informacoes.missao || "";
        modalDestaque.textContent = informacoes.destaque || "";
        modalTipo.textContent = tipoNavio;

        modalZoom.classList.add("ativo");
        modalZoom.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-aberto");
        botaoFechar.focus();
    });

    card.addEventListener("keydown", evento => {
        if (evento.key === "Enter" || evento.key === " ") {
            evento.preventDefault();
            card.click();
        }
    });
});

botaoFechar.addEventListener("click", fecharZoom);
modalZoom.addEventListener("click", evento => {
    if (evento.target === modalZoom) fecharZoom();
});

document.addEventListener("keydown", evento => {
    if (evento.key === "Escape" && modalZoom.classList.contains("ativo")) {
        fecharZoom();
    }
});

const informacoesPorTipo = {
    "Navio multipropósito": { funcao: "Apoio, projeção de poder e operações conjuntas", missao: "Executa transporte de pessoal e meios, apoio aéreo, evacuação e operações humanitárias.", destaque: "Grande versatilidade operacional" },
    "Fragata": { funcao: "Escolta e defesa naval", missao: "Protege navios e áreas marítimas contra ameaças de superfície, aéreas e submarinas.", destaque: "Capacidade de escolta e vigilância" },
    "Submarino": { funcao: "Vigilância e defesa submersa", missao: "Realiza patrulha, coleta de informações, dissuasão e proteção das áreas marítimas.", destaque: "Operação discreta em ambiente submerso" },
    "Navio-patrulha": { funcao: "Fiscalização e presença naval", missao: "Patrulha a costa, fiscaliza a navegação e atua em buscas, salvamentos e segurança marítima.", destaque: "Presença permanente na faixa costeira" },
    "Navio de pesquisa": { funcao: "Pesquisa científica marítima", missao: "Apoia estudos oceanográficos, coleta dados ambientais e auxilia atividades científicas.", destaque: "Ambiente móvel de pesquisa" },
    "Navio-escola": { funcao: "Formação e instrução naval", missao: "Instrui futuros oficiais e militares em navegação, prática profissional e vida embarcada.", destaque: "Treinamento prático de navegação" },
    "Navio hidrográfico": { funcao: "Levantamento e segurança da navegação", missao: "Mapeia relevos submarinos, correntes e profundidades para apoiar cartas náuticas.", destaque: "Informações fundamentais à navegação" },
    "Navio de desembarque": { funcao: "Transportar tropas e equipamentos", missao: "Apoia operações anfíbias, traslado de cargas e desembarque de meios militares.", destaque: "Mobilidade logística marítima" },
    "Corveta": { funcao: "Patrulha e defesa costeira", missao: "Apoia escolta, vigilância, fiscalização e proteção das águas jurisdicionais brasileiras.", destaque: "Força naval flexível e rápida" },
    "Navio auxiliar": { funcao: "Apoio logístico à esquadra", missao: "Transporta suprimentos, combustíveis e materiais para sustentar operações navais.", destaque: "Suporte à prontidão da Força Naval" },
    "Navio de apoio": { funcao: "Apoio operacional e científico", missao: "Auxilia operações no litoral, transporte de equipes e tarefas de pesquisa ou manutenção.", destaque: "Apoio especializado em ambientes costeiros" },
    "Navio oceanográfico": { funcao: "Pesquisa dos oceanos", missao: "Executa campanhas científicas e coleta dados sobre o mar e o fundo oceânico.", destaque: "Base para estudos oceânicos" },
    "Navio de apoio logístico": { funcao: "Transporte e apoio logístico", missao: "Move militares, suprimentos e equipamentos necessários às atividades da Marinha.", destaque: "Conectividade logística naval" }
};


