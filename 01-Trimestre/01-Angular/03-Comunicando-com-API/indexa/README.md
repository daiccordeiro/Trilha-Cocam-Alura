# Comunicando-se com uma API via requisições HTTP - Angular 17 | Indexa 

> Projeto de estudos desenvolvido durante o curso **Angular: comunicando-se com uma API via requisições HTTP **, focado na integração da aplicação **Indexa** (Agenda de Contatos) com uma API REST simulada via `JSON-Server`, utilizando `HttpClient`, requisições `GET` e consumo de fluxos assíncronos com `Observable` e `subscribe()`.

---

## O que foi estudado

### Aula 1 – Comunicação com o Backend
> Objetivo: Configurar um backend simulado com `JSON-Server` e buscar os contatos da aplicação via requisição HTTP `GET`.

- Comandos do Angular CLI usados:
  ```
  - npm install -g @angular/cli@17.0.0
  - npm i
  - ng serve --open	
  
  - cd backend/:
    - npm init -y	
	- npm i -g json-server@0.17.4
	- npm start para subir a API  
  ```

- O que foi feito:
  - Utilização do projeto `Indexa` - **Agenda de Contatos** do curso anterior como base;
  - Criação da pasta `Backend`, inicialização com `npm init -y`, configuração do `db.json` e ajuste do script `"start": "json-server --watch db.json --port 3000"`;
  - Implementação do método `listarContatos()` no serviço usando `HttpClient` e `GET`;
  - Consumo do retorno assíncrono com `subscribe()` consumindo os dados emitidos por um `Observable` exibindo os contatos na interface.

- Conceitos apresentados:
  - `JSON-Server`: biblioteca Node.js que simula uma API RESTful a partir de um arquivo JSON `(db.json)` para testes e desenvolvimento local.
  - `HttpClient`: serviço do Angular para fazer requisições HTTP (como `get()`), que por padrão retornam um `Observable`.
  - `Observable`: estrutura para lidar com dados e eventos assíncronos (como respostas HTTP), emitindo valores, erros ou conclusão para quem se inscreve nele.
  - `subscribe()`: método usado para "assinar" um `Observable` e reagir aos dados ou eventos emitidos de forma assíncrona.
---

### Aula 2 – Salvando informações
> Objetivo: Enviar novos contatos ao backend via requisição POST, criar a tela de perfil com ícones e configurar rotas com parâmetros.

- Comandos do Angular CLI usados:
  ```
  - ng g c paginas/perfil-contato
  ```

- O que foi feito:
  - Implementação do envio de novos contatos ao backend utilizando o método HTTP `POST`;
  - Criação da estrutura da página `perfil-contato` e importação dos ícones do `Material Icons`;
  - Configuração de rota dinâmica com parâmetro e uso de `routerLink` passando o id `(/perfil-contato, id)`.

- Conceitos apresentados:
  - `POST`: método HTTP utilizado para enviar e criar novos registros no servidor/API.
  - `Material Icons`: biblioteca de ícones vetoriais do Google utilizada na interface da aplicação.
  - `routerLink`: diretiva de navegação do Angular que também permite passar parâmetros dinâmicos na URL (como o `id` do contato).
---

### Aula 3 – Obtendo parâmetros das rotas
> Objetivo: Ler parâmetros da URL para buscar, editar ou excluir contatos específicos no backend.

- O que foi feito:
  - Uso do `ActivatedRoute` para acessar parâmetros da rota ativa (como o `id` do contato);
  - Criação do método `buscarPorId` no serviço de contato para consultar um registro específico;
  - Implementação da exclusão de contato via requisição HTTP `DELETE`;
  - Implementação da edição via `PUT` e diferenciação entre salvar um novo contato e atualizar um existente com base nos parâmetros da rota;
  - Uso de `patchValue` para preencher parcialmente os campos do formulário reativo.

- Conceitos apresentados:
  - `ActivatedRoute`: serviço do Angular que fornece informações sobre a rota ativa, incluindo parâmetros passados na URL.
  - `DELETE`: método HTTP usado para remover um recurso existente no servidor/API.
  - `PUT`: método HTTP usado para atualizar os dados de um recurso existente no servidor/API.
  - `patchValue`: método de formulários reativos que atualiza parcialmente os valores dos campos sem exigir todos os campos do formulário.
---

### Aula 4 – Adicionando imagens com o FileReader
> Objetivo: Permitir o upload e exibição dinâmica de imagens nos contatos convertendo arquivos para Base64.

- O que foi feito:
  - Implementação do fluxo para adicionar imagens aos contatos;
  - Leitura e conversão de arquivos de imagem para Base64 usando `FileReader`;
  - Vinculação dinâmica da imagem no template via binding no atributo `[src]`;
  - Atualização dos componentes de contato, lista de contatos e perfil para exibir as imagens.

- Conceitos apresentados:
  - `FileReader`: API nativa do navegador usada para ler o conteúdo de arquivos (como imagens selecionadas pelo usuário) de forma assíncrona.
  - `Base64`: Formato de codificação que representa dados binários (como imagens) como texto, facilitando o envio e armazenamento em JSON.
  - `Binding de atributo [src]`: property binding que conecta uma propriedade do componente ao atributo `src` da tag `<img>`, atualizando a imagem na tela sem recarregar a página.
---

### Aula 5 – Componetização e boas práticas
> Objetivo: Refatorar templates para reaproveitar o cabeçalho com dados dinâmicos e centralizar mensagens de erro em um componente próprio.

- Comandos do Angular CLI usados:
  ```
  - ng g c componentes/mensagem-erro
  ```

- O que foi feito:
  - Reaproveitamento do componente de cabeçalho nas telas `formulario-contato`, `lista-contatos` e `perfil-contato` usando as entradas `titulo`, `bannerSrc` e `telaInicial`;
  - Ajuste dos títulos e caminhos das imagens conforme cada tela;
  - Criação do componente `mensagem-erro` para eliminar repetição de código nos formulários.

- Conceitos apresentados:
  - `Reaproveitamento de Componentes`: técnica de dividir a interface em blocos configuráveis para usar a mesma estrutura em várias telas sem duplicar código.
  - `Refatoração de Templates`: organização do HTML para reduzir repetições e deixar cada tela mais clara e fácil de manter.
---

## Preview do projeto
<p align="center">
	<img src="./src/assets/IndexaAPI.gif" alt="Demonstração Indexa API" width="100%"/>
</p>

## Tecnologias
- [Angular 17.0.0](https://angular.dev/)
- Typescript
- HTML / CSS
- [JSON-Server 0.17.4](https://www.npmjs.com/package/json-server?activeTab=readme)
- Node.js v18.18.2
- [RxJs](https://rxjs.dev/)
- [Figma](https://www.figma.com/pt-br/comunidade/file/1412833147858924152/angular-comunicando-se-com-uma-api-via-requisicoes-http-indexa)
- [Material Icons](https://fonts.google.com/icons)

## Como executar
```
- npm install
- ng serve
- Acesse no navegador: http://localhost:4200
```
---

## Anotações importantes
- Durante a execução, a API (`npm start` na pasta do backend) precisa ficar rodando junto com o frontend para que os endpoints sejam consumidos.
- O método `get()` do HttpClient só dispara/entrega os dados ao consumidor quando há inscrição via `subscribe()`.
- As operações HTTP GET, POST, PUT e DELETE completam o ciclo CRUD conectado ao backend simulado.
- Ler parâmetros com `ActivatedRoute` permite reutilizar telas e fluxos (como diferenciar cadastro de edição de contato).
- O `patchValue` facilita o preenchimento de dados vindos da API no formulário sem sobrescrever de forma rígida toda a estrutura de uma vez.
- Como o backend simulado usa um arquivo JSON (`db.json`), converter a imagem para `Base64` permite salvar a imagem como string junto aos dados do contato.
- Usar `[src]` no template mantém a exibição da foto sincronizada com as alterações feitas no componente.
- Centralizar mensagens de erro em um componente dedicado reduz repetição no HTML e facilita ajustar o visual ou a regra de exibição em um único lugar.
- Parametrizar cabeçalhos com valores específicos por tela (`titulo`, `bannerSrc` e `telaInicial`) mantém a consistência visual sem engessar o componente.
- Este projeto dá continuidade à base construída no curso de formulários e roteamento da agenda Indexa.
