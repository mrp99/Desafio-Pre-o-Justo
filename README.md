## Tecnologias Utilizadas
- Angular v18 – Framework principal da aplicação
- HttpClient – Para comunicação com a API REST
- RxJS – Para manipulação reativa de dados
- Tailwind CSS – Estilização responsiva e utilitária
- ngx-pagination – Paginação simples e eficiente
- TypeScript – Tipagem forte e moderna
- JSONPlaceholder API – Fonte de dados simulada para Posts e Comentários


### 🔧 Métodos Implementados - PostService

| Método                    | Descrição                                                                 |
|---------------------------|---------------------------------------------------------------------------|
| `getPosts()`              | Busca todos os posts da API. Retorna um `Observable<Post[]>`.             |
| `getPost(id: number)`     | Busca um post específico pelo `id`. Retorna um `Observable<Post>`.        |
| `createPost(post)`        | Cria um novo post. Recebe um `Partial<Post>` e retorna `Observable<Post>`.|
| `updatePost(id, post)`    | Atualiza um post existente. Retorna `Observable<Post>`.                   |
| `deletePost(id: number)`  | Exclui um post pelo `id`. Retorna `Observable<any>`.                      |

### PostListComponent - Componente responsável por:
- **Exibir** a lista de posts consumidos da API JSONPlaceholder
- **Excluir** posts com confirmação antes da remoção
- Utiliza `ngx-pagination` para navegação entre páginas
- Estilizado com Tailwind CSS para layout responsivo(tailwind)

### PostFormComponent - Componente responsável por:
- **Criar** novos posts via formulário
- **Editar** posts existentes em um modal
- Validação de campos obrigatórios (título e corpo)
- Comunicação direta com o `PostService`
- Estilização com Tailwind CSS para layout limpo e responsivo

Observação: por falta de energia não pode continuar, e sim falta bastante coisa pois so foi o basico até aqui. tem consertar o edit, fazer o gerenciamento de estado, async pipe. para o post. e resto para commits.