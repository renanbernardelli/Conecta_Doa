import "./style.css";
import { lerNomeUsuario, lerToken, sair, verificarSaude } from "./api.js";
import { telaDoacoes, telaNovaDoacao } from "./pages/doacoes.js";
import { telaDoadores } from "./pages/doadores.js";
import { telaLogin } from "./pages/login.js";

const app = document.querySelector("#app");
const menu = document.querySelector("#menu");
const sessao = document.querySelector("#sessao");

const rotas = {
  "#/doadores": telaDoadores,
  "#/doacoes/nova": telaNovaDoacao,
  "#/doacoes": telaDoacoes,
};

function navegar() {
  const logado = Boolean(lerToken());
  menu.hidden = !logado;
  sessao.hidden = !logado;
  if (!logado) {
    telaLogin(app, navegar);
    return;
  }
  document.querySelector("#usuario").textContent = lerNomeUsuario();

  const rota = rotas[location.hash] ? location.hash : "#/doadores";
  for (const link of document.querySelectorAll("nav a")) {
    if (link.getAttribute("href") === rota) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  rotas[rota](app);
}

document.querySelector("#sair").addEventListener("click", () => {
  sair();
  navegar();
});

window.addEventListener("hashchange", navegar);
navegar();

const statusApi = document.querySelector("#status-api");
verificarSaude()
  .then((saude) => (statusApi.textContent = `${saude.status}, banco: ${saude.banco}`))
  .catch(() => (statusApi.textContent = "fora do ar"));
