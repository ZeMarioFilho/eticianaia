# Portal da Disciplina — Ética e Implicações Sociais da IA

Portal público (sem login, sem banco de dados) em estilo biblioteca digital acadêmica. Todo conteúdo de exemplo será claramente marcado como "Conteúdo de exemplo".

## Identidade visual
- Paleta: azul-marinho profundo (fundo de destaque/cabeçalho), roxo (primária), lavanda (acentos/realces), branco (leitura).
- Tipografia: Fraunces (títulos, serifada elegante) + Source Sans 3 (texto), com corpo de leitura ~18px e linha confortável.
- Gradiente sutil marinho→roxo apenas no destaque inicial; padrão gráfico discreto de "rede neural" em linhas finas.
- Ícones lucide, foco visível, contraste AA, link "Pular para o conteúdo".

## Páginas (cada uma com rota própria e metadados)
```text
/                         Início
/ebook                    Leitor — abre o primeiro tópico / visão do sumário
/ebook/$capitulo          Capítulo
/ebook/$capitulo/$secao   Seção (inclui subseções como âncoras)
/ebook/busca?q=           Resultados de busca no texto
/aulas                    Lista de aulas
/aulas/$aula              Página individual da aula
/materiais?categoria=&aula=  Biblioteca com filtros
/referencias              Referências
```

- **Cabeçalho**: nome da disciplina + Início, E-book, Aulas, Materiais, Referências; menu em gaveta no celular.
- **Início**: destaque com título, frase de apresentação, botões "Ler o e-book" e "Explorar materiais"; acesso rápido às aulas; materiais recentes; apresentação da disciplina; rodapé sem dados institucionais inventados.
- **E-book**: sumário lateral recolhível (capítulos > seções > subseções), seção atual destacada, gaveta no celular; texto principal; anterior/próximo; botão "Baixar PDF" (ou "Material em preparação" se sem link); campo de busca que procura no texto completo e mostra trechos com o termo realçado, levando à seção.
- **Aulas**: Aula 1 cadastrada como exemplo (número, título, descrição, conteúdos, slides, estudos de caso, vídeos/complementares); estrutura pronta para próximas aulas.
- **Materiais**: lista com título, descrição, categoria, aula/capítulo relacionado e ação Abrir/Baixar; filtros por categoria e aula refletidos na URL; estado vazio quando nada corresponde.
- **Referências**: título, autor/instituição, ano, descrição, link — lista vazia com mensagem até que referências reais sejam cadastradas (nada inventado).

## Conteúdo
- E-book de exemplo: 2 capítulos curtos com seções e subseções, rotulados como exemplo — sem simular o texto original.
- Nenhum link falso: todos os arquivos começam sem endereço e mostram "Material em preparação".

## Detalhes técnicos
- Dados separados da interface em `src/content/`: `ebook.ts` (árvore capítulos/seções/subseções com slugs e blocos de texto), `aulas.ts`, `materiais.ts`, `referencias.ts`, e `links.ts` — configuração central de URLs de arquivos (substituir quando expirarem).
- Novos capítulos/aulas/materiais = adicionar entradas nos dados; rotas dinâmicas se ajustam sozinhas.
- Busca: índice em memória sobre o texto de todas as seções, sem diferenciar acentos/maiúsculas.
- Estados: carregamento (pendingComponent), não encontrado (notFound para slugs inválidos), erro/ausência de arquivo.
- Tokens de cor em `src/styles.css` (oklch), fontes via `<link>` no root, componentes shadcn reutilizáveis.
- Testes pequenos: busca encontra termo no corpo do texto; material sem link fica "em preparação"; filtros por categoria/aula.
