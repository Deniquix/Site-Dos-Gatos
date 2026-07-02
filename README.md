# 🐱 Orfanato dos Gatos

Site para divulgação e gestão de adoção de gatos, com cadastro de animais, formulário de contato e persistência de dados no **MongoDB**.

## ✨ Funcionalidades

- Página inicial institucional
- Página de Adoções com cards de gatos carregados dinamicamente do banco de dados
- Painel **Admin** para cadastrar e excluir gatos (com upload de foto)
- Formulário de Contato integrado ao backend (mensagens salvas no banco)
- API REST própria construída com Express + MongoDB

## 🛠️ Tecnologias

- **Backend:** Node.js, Express
- **Banco de dados:** MongoDB + Mongoose
- **Upload de imagens:** Multer
- **Frontend:** HTML, CSS e JavaScript puro (sem framework)

## 📂 Estrutura do projeto

```
Gatos/
├── config/
│   └── database.js        # Conexão com o MongoDB
├── controllers/
│   ├── gatoController.js   # Lógica das rotas de gatos
│   └── contatoController.js
├── middleware/
│   └── upload.js           # Configuração do Multer (upload de imagens)
├── models/
│   ├── Gato.js              # Schema do Mongoose
│   └── Contato.js
├── routes/
│   ├── gatos.js
│   └── contato.js
├── public/                  # Frontend (servido pelo Express)
│   ├── index.html
│   ├── adocao.html
│   ├── admin.html
│   ├── contato.html
│   ├── *.css
│   ├── img/                 # Imagens fixas do site (logo, banners...)
│   └── js/                  # Scripts do frontend
├── uploads/                  # Fotos enviadas pelo painel admin (gerado em runtime)
├── server.js                 # Ponto de entrada da aplicação
├── package.json
└── .env.example
```

## 🚀 Como rodar localmente

### 1. Pré-requisitos
- [Node.js](https://nodejs.org/) instalado (v18 ou superior recomendado)
- Uma conta no [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (gratuita) ou MongoDB instalado localmente

### 2. Clonar/baixar o projeto e instalar dependências
```bash
cd Gatos
npm install
```

### 3. Configurar variáveis de ambiente
Renomeie o arquivo `.env.example` para `.env` e preencha com seus dados:

```env
PORT=3000
MONGO_URI=mongodb+srv://USUARIO:SENHA@cluster.mongodb.net/gatos
```

> Pra pegar sua `MONGO_URI`: no MongoDB Atlas, vá em **Database > Connect > Drivers**, copie a connection string e substitua `USUARIO` e `SENHA` pelas credenciais do seu usuário de banco.

### 4. Iniciar o servidor
```bash
npm run dev    # com reinício automático (nodemon)
# ou
npm start      # produção
```

### 5. Acessar o site
Abra o navegador em:
```
http://localhost:3000
```

## 📡 Rotas da API

### Gatos
| Método | Rota          | Descrição                              |
|--------|---------------|-----------------------------------------|
| GET    | `/gatos`      | Lista todos os gatos cadastrados        |
| POST   | `/gatos`      | Cadastra um novo gato (`nome`, `descricao`, `imagem` como arquivo) |
| DELETE | `/gatos/:id`  | Remove um gato pelo ID                  |

### Contato
| Método | Rota       | Descrição                                  |
|--------|------------|---------------------------------------------|
| GET    | `/contato` | Lista as mensagens recebidas                |
| POST   | `/contato` | Envia uma nova mensagem de contato (JSON)   |

## 📝 Páginas

| Página            | Caminho           | Descrição                                  |
|-------------------|--------------------|---------------------------------------------|
| Home              | `/index.html`      | Página inicial                              |
| Adoções           | `/adocao.html`     | Lista de gatos disponíveis (vem do banco)   |
| Admin             | `/admin.html`      | Cadastro e exclusão de gatos                |
| Contato           | `/contato.html`    | Formulário de contato                       |

## 🖼️ Imagens

As imagens em `public/img/` (logo, banners, fotos ilustrativas) são placeholders. Basta substituir os arquivos pelos seus, **mantendo os mesmos nomes**, que o site já atualiza automaticamente. As fotos cadastradas pelo painel Admin ficam em `uploads/` e são geradas automaticamente.

## 📌 Observações

- O site inteiro (frontend + API) roda numa única aplicação Express na mesma porta.
- A pasta `uploads/` é criada automaticamente se não existir.
- Gatos cadastrados sem foto recebem a imagem padrão `gato-padrao.png`.
