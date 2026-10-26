# Aulas em cards na página inicial (6 aulas com datas)

## O que muda
- A seção "Aulas" da página inicial passa de lista em linhas para cards, em grade: 3 por linha no computador, 2 no tablet e 1 no celular.
- Cada card mostra o número grande ("01"), o título (se houver), o dia, a data e o horário, além de um selo de situação:
  - Aula 01: "Disponível", com o título "IA, Sociedade e Poder Algorítmico" e o link "Acessar aula →". Data: sexta, 23/10, das 19h às 22h.
  - Aulas 02 a 06: selo "Em construção" e card mais discreto, sem link.
    - Aula 02: quinta, 29/10, das 19h às 22h
    - Aula 03: sexta, 30/10, das 19h às 22h
    - Aula 04: sábado, 31/10, das 08h às 12h
    - Aula 05: sábado, 31/10, das 13h às 17h
    - Aula 06: quinta, 05/11, das 19h às 22h. Você escreveu 05/10, mas acredito que seja 05/11, porque essa é a quinta-feira depois do dia 31/10.
- Nas aulas 02 a 06 não vou criar títulos nem descrições. Elas aparecem como "Aula 02" e assim por diante até você me enviar o conteúdo.
- A página "Aulas" também vai listar as 6 aulas com datas e situação, para ficar igual à página inicial.

## O que não muda
- O conteúdo da Aula 01 e as outras seções da página inicial.

## Detalhes técnicos
- Em `src/content/aulas.ts`: adicionar os campos `date`, `weekday`, `time` e `status` ("disponivel" ou "em-construcao") e incluir as entradas das aulas 02 a 06 sem conteúdo. As aulas em construção não ganham página própria. Se alguém abrir o endereço dela, aparece a mensagem de página não encontrada ou de "em construção".
- `src/routes/index.tsx` e `aulas.index.tsx` passam a mostrar os cards. O card da Aula 01 é um link; os demais não são clicáveis.
- Registrar as datas na memória do projeto e no roadmap, e criar um teste com as 6 datas e com a regra de que só a Aula 01 está disponível.
- Conferir no navegador em computador e celular.
