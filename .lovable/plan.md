# Aulas em cards na página inicial

## O que muda
- A seção "Aulas" da página inicial deixa de ser uma lista em linhas e passa a mostrar cada aula como um card.
- Cada card traz o número grande da aula ("01") em lavanda, o título, a descrição curta e um "Acessar aula →" no rodapé do card. O card inteiro pode ser clicado.
- Os cards ficam em grade: 3 por linha no computador, 2 no tablet e 1 no celular. Têm borda suave, cantos arredondados e um leve destaque ao passar o mouse.
- O link "Ver todas" continua no mesmo lugar.

## O que não muda
- Os textos das aulas, os links e as outras seções da página.

## Detalhes técnicos
- Alterar só a seção de aulas em `src/routes/index.tsx` (`ul` em grid `sm:grid-cols-2 lg:grid-cols-3`, `Link` como card com `bg-card border rounded-xl`, usando os tokens que já existem).
- Conferir no navegador em computador e celular.
