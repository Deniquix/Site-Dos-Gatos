const formGato       = document.getElementById("form-gato");
const listaGatos     = document.getElementById("lista-gatos");
const mensagemStatus = document.getElementById("mensagem-status");
const overlay        = document.getElementById("modal-overlay");
const modalImg       = document.getElementById("modal-img");
const modalNome      = document.getElementById("modal-nome");
const modalDesc      = document.getElementById("modal-descricao");
const btnFechar      = document.getElementById("modal-fechar");

/* ── MODAL ── */
function abrirModal(imagem, nome, descricao) {
    modalImg.src              = imagem;
    modalNome.textContent     = nome;
    modalDesc.textContent     = descricao;
    overlay.classList.add("ativo");
    document.body.style.overflow = "hidden";
}

function fecharModal() {
    overlay.classList.remove("ativo");
    document.body.style.overflow = "";
}

btnFechar.addEventListener("click", fecharModal);
overlay.addEventListener("click", (e) => { if (e.target === overlay) fecharModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecharModal(); });

/* ── LISTA ── */
async function carregarLista() {

    try {

        const resposta = await fetch("/gatos");
        const gatos    = await resposta.json();

        if (gatos.length === 0) {
            listaGatos.innerHTML = "<p>Nenhum gato cadastrado ainda.</p>";
            return;
        }

        listaGatos.innerHTML = gatos.map(gato => {

            const img = gato.imagem === "gato-padrao.png"
                ? `/img/${gato.imagem}`
                : `/uploads/${gato.imagem}`;

            const nomeEsc = gato.nome.replace(/"/g, "&quot;");
            const descEsc = gato.descricao.replace(/"/g, "&quot;");

            return `
                <div class="card-admin"
                     data-imagem="${img}"
                     data-nome="${nomeEsc}"
                     data-descricao="${descEsc}">
                    <img src="${img}" alt="${nomeEsc}">
                    <h3>${gato.nome}</h3>
                    <p>${gato.descricao}</p>
                    <button class="btn-excluir" data-id="${gato._id}">Excluir</button>
                </div>
            `;

        }).join("");

    } catch (erro) {
        listaGatos.innerHTML = "<p>Erro ao carregar gatos.</p>";
        console.error(erro);
    }

}

/* ── CLIQUE NO CARD (modal ou excluir) ── */
listaGatos.addEventListener("click", async (e) => {

    // Botão excluir
    if (e.target.classList.contains("btn-excluir")) {
        const id = e.target.dataset.id;
        if (!confirm("Tem certeza que deseja excluir este gato?")) return;
        try {
            const r = await fetch(`/gatos/${id}`, { method: "DELETE" });
            if (!r.ok) throw new Error();
            carregarLista();
        } catch { alert("Erro ao excluir."); }
        return;
    }

    // Clique no card (exceto no botão)
    const card = e.target.closest(".card-admin");
    if (card) {
        abrirModal(card.dataset.imagem, card.dataset.nome, card.dataset.descricao);
    }

});

/* ── CADASTRO ── */
formGato.addEventListener("submit", async (e) => {

    e.preventDefault();
    mensagemStatus.textContent  = "Enviando...";
    mensagemStatus.style.color  = "black";

    try {

        const r = await fetch("/gatos", { method: "POST", body: new FormData(formGato) });
        if (!r.ok) { const err = await r.json(); throw new Error(err.erro || "Erro"); }

        mensagemStatus.textContent = "Gato cadastrado com sucesso!";
        mensagemStatus.style.color = "green";
        formGato.reset();
        carregarLista();

    } catch (err) {
        mensagemStatus.textContent = err.message;
        mensagemStatus.style.color = "red";
    }

});

document.addEventListener("DOMContentLoaded", carregarLista);
