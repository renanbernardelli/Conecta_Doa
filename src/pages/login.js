import { entrar } from "../api.js";
import { esconderMensagem, mostrarMensagem } from "../ui.js";

// Tela: login
export function telaLogin(app, aoEntrar) {
  app.innerHTML = `
    <div class="login">
      <h1>Entrar</h1>
      <form id="form-login" class="cartao">
        <label>
          E-mail
          <input name="email" type="email" required autocomplete="username" />
        </label>
        <label>
          Senha
          <input name="senha" type="password" required autocomplete="current-password" />
        </label>
        <button type="submit">Entrar</button>
        <p id="msg-login" class="mensagem" role="status" hidden></p>
      </form>
    </div>
  `;

  const form = app.querySelector("#form-login");
  const botao = form.querySelector("button");
  const msg = app.querySelector("#msg-login");

  form.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    botao.disabled = true;
    esconderMensagem(msg);
    try {
      await entrar(form.elements.email.value, form.elements.senha.value);
      aoEntrar();
    } catch (erro) {
      mostrarMensagem(msg, erro.message, "erro");
      form.elements.senha.value = "";
      form.elements.senha.focus();
    } finally {
      botao.disabled = false;
    }
  });
}
