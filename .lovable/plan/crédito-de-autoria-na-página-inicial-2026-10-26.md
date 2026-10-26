# Crédito de autoria na página inicial

## Onde colocar (sugestão)

1. **Abertura da página (destaque principal)** — logo abaixo da frase "Compreender a inteligência artificial é também compreender a sociedade que ela transforma.", uma linha discreta e elegante:
   "Material elaborado pelo Prof. José Mário Souza"
   com um pequeno traço dourado antes, no mesmo estilo editorial da Folha de Rosto. É o primeiro lugar que o visitante vê, sem competir com o título.

2. **Rodapé (todas as páginas)** — trocar "Informações institucionais a serem cadastradas." por "Conteúdo produzido pelo Prof. José Mário Souza · 2026". Assim a autoria aparece também no e-book, aulas e materiais.

3. **Seção "Sobre a disciplina"** — nada muda agora; quando você enviar a ementa oficial, ela pode incluir uma apresentação do professor.

## O que não muda
- Título, botões, aulas, materiais e o restante do layout.
- Nenhum texto inventado além da linha de autoria.

## Detalhes técnicos
- Editar `src/routes/index.tsx` (linha de crédito no hero, usando tokens existentes `text-lavender`/dourado) e `SiteFooter` em `src/components/portal/SiteHeader.tsx`.
- Nome exibido: "Prof. José Mário Souza" (salvo na memória do projeto).
- Conferir no navegador em computador e celular.
