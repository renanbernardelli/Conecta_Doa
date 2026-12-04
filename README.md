# ConectaDoa

Sistema de gestão de doações para uma organização social. Projeto Integrador Extensionista II · ADS.

Funcionalidades do MVP: login com JWT, cadastro/edição/exclusão de doadores e registro de doações com vários itens.

## Pré-requisitos

- **Node.js** 24 ou superior (testado com 24.14)
- **Vite+ (`vp`)**: instale pelo guia https://viteplus.dev/guide/ e reabra o terminal depois
- **MySQL Server** 8.0 em execução, com um usuário que tenha permissão para criar bancos

## Como rodar

1. Clone o repositório e entre na pasta:

   ```bash
   git clone https://github.com/renanbernardelli/Conecta_Doa.git
   cd Conecta_Doa
   ```

2. Instale as dependências:

   ```bash
   vp install
   ```

3. Crie o banco de dados e os dados de exemplo. No MySQL (pelo MySQL Workbench, pelo `mysql` ou por outra ferramenta), rode na ordem:

   ```sql
   SOURCE database/schema.sql;
   SOURCE database/seed.sql;
   ```

   O `schema.sql` apaga e recria o banco `conectadoa`, então pode ser rodado de novo para zerar os dados.

4. Crie o arquivo `.env` a partir do modelo:

   ```bash
   cp .env.example .env
   ```

   No Windows (PowerShell), use `Copy-Item .env.example .env`.

   Edite o `.env` e preencha:
   - `DB_PASSWORD`: a senha do seu usuário do MySQL
   - `JWT_SECRET`: um texto longo e aleatório. Para gerar um:

     ```bash
     node -e "console.log(crypto.randomBytes(32).toString('hex'))"
     ```

5. Inicie a API, em um terminal:

   ```bash
   vp run api
   ```

6. Inicie o frontend, em outro terminal (a partir da mesma pasta):

   ```bash
   vp dev
   ```

7. Abra http://localhost:5173 e entre com o usuário de demonstração (abaixo).

## Usuário de demonstração

- E-mail: `voluntario@exemplo.com`
- Senha: `conectadoa123`

Esse usuário é criado pelo `database/seed.sql`. O banco guarda só o hash bcrypt da senha.

## Variáveis do `.env`

| Variável | Para que serve | Valor padrão no `.env.example` |
|---|---|---|
| `PORT` | Porta da API | `3000` |
| `DB_HOST` | Endereço do MySQL | `127.0.0.1` |
| `DB_PORT` | Porta do MySQL | `3306` |
| `DB_USER` | Usuário do MySQL | `root` |
| `DB_PASSWORD` | Senha do MySQL | `sua_senha` (troque) |
| `DB_NAME` | Nome do banco | `conectadoa` |
| `JWT_SECRET` | Segredo que assina os tokens. Obrigatório: sem ele a API não inicia | (troque) |
| `JWT_EXPIRES_IN` | Validade do token | `8h` |

O arquivo `.env` contém segredos e não vai para o repositório (está no `.gitignore`).

## Rotas da API

Todas as rotas abaixo começam com `/api`. Exceto a de saúde e a de login, todas exigem o cabeçalho `Authorization: Bearer <token>`; sem ele a resposta é 401.

| Método | Rota | Descrição |
|---|---|---|
| GET | `/health` | Estado da API e da conexão com o banco (pública) |
| POST | `/auth/login` | Recebe `email` e `senha`; devolve o token (público) |
| GET | `/doadores` | Lista os doadores |
| GET | `/doadores/:id` | Mostra um doador |
| POST | `/doadores` | Cadastra um doador |
| PUT | `/doadores/:id` | Edita um doador |
| DELETE | `/doadores/:id` | Exclui um doador |
| GET | `/itens` | Lista os itens e suas categorias |
| GET | `/doacoes` | Lista as doações |
| POST | `/doacoes` | Registra uma doação com um ou mais itens |

Para testar as rotas manualmente, use o arquivo `api.http` com a extensão REST Client do VS Code. Ele também segue a especificação `openapi.yaml`.

## Estrutura

```
database/      schema.sql (tabelas) e seed.sql (dados de exemplo)
server/        API Express: index.js, db.js, auth.js, validacao.js, routes/
src/           Frontend: main.js (rotas por #), api.js, ui.js, pages/
index.html     Página do frontend
vite.config.ts Configuração do Vite+ (proxy de /api para a porta 3000)
api.http       Testes manuais da API
openapi.yaml   Documentação da API
```

## Scripts

- `vp run api`: inicia a API Express na porta 3000, reiniciando ao salvar arquivos.
- `vp dev`: inicia o frontend Vite na porta 5173.
- `vp build`: gera a versão de produção na pasta `dist/`.
