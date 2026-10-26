# Plano de Ensino na página inicial e nos materiais

O documento enviado traz mais do que a ementa: curso, disciplina, carga horária, ementa, conteúdo programático e bibliografia básica. Com isso dá para preencher bem a área "Sobre a disciplina", sem inventar texto.

## O que muda

1. **Página inicial: "Sobre a disciplina"** (no lugar do texto de exemplo e do selo "exemplo")
   - Linha de identificação: Especialização em Inteligência Artificial (I.A) e Machine Learning · 30 h.
   - Ementa (texto integral do documento).
   - Conteúdo programático: os 7 tópicos em lista.
   - Botão "Ver plano de ensino completo" e botão "Baixar plano de ensino (PDF)".

2. **Nova página "Plano de Ensino"** (`/plano-de-ensino`), com link no menu do site
   - Cabeçalho: curso, disciplina, carga horária.
   - Ementa, Conteúdo programático e Bibliografia básica (as 3 obras, como estão no documento).
   - Botão para baixar o PDF original.

3. **Materiais**
   - O PDF entra na biblioteca de materiais na categoria "Plano de ensino", marcado como "Todas as aulas" (sem ligação a uma aula específica).

## Observações
- Textos copiados exatamente do documento. Há um erro de digitação na ementa ("Tambão" em vez de "Também"); vou corrigir para "Também", a menos que prefira manter igual ao original.
- Dados internos do formulário (código, versão, aprovação) não serão exibidos.

## Detalhes técnicos
- Conteúdo em `src/content/plano-de-ensino.ts`; PDF enviado como asset, URL em `links.ts` (`plano-ensino-pdf`).
- Nova categoria em `materiais.ts`; rota `src/routes/plano-de-ensino.tsx` com head() próprio; link no `SiteHeader`.
- Teste: ementa, 7 tópicos e 3 referências básicas; material sem `aula`.
