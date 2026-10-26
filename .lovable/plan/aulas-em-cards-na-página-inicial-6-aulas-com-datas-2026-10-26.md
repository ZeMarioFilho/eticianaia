# Aulas em cards na página inicial (6 aulas com datas)

## O que muda
- A seção "Aulas" da página inicial passa de lista em linhas para cards, em grade: 3 por linha no computador, 2 no tablet e 1 no celular.
- Cada card mostra o número grande ("01"), o título, o capítulo relacionado do e-book ("Capítulo 1 do e-book"), o dia, a data, o horário e um selo de situação:
  - Aula 01: IA, Sociedade e Poder Algorítmico. Sexta, 23/10, das 19h às 22h. Selo "Disponível" e link "Acessar aula →".
  - Aula 02: Viés Algorítmico, Fairness e Discriminação. Quinta, 29/10, das 19h às 22h.
  - Aula 03: Responsabilidade (Accountability), Transparência (FAT/ML) e Explainable AI (XAI). Sexta, 30/10, das 19h às 22h.
  - Aula 04: Privacidade, Vigilância e LGPD. Sábado, 31/10, das 08h às 12h.
  - Aula 05: IA, Trabalho e Transformação Profissional. Sábado, 31/10, das 13h às 17h.
  - Aula 06: Governança, Regulação e IA Responsável. Quinta, 05/11, das 19h às 22h. Você escreveu 05/10, mas acredito que seja 05/11, a quinta-feira seguinte ao dia 31/10.
- As aulas 02 a 06 recebem o selo "Em construção", aparecem com destaque mais discreto e ainda não podem ser clicadas. Não vou criar descrições para elas.
- A página "Aulas" também vai listar as 6 aulas com datas e situação, para ficar igual à página inicial.

## O que não muda
- O conteúdo da Aula 01 e as outras seções da página inicial.

## Detalhes técnicos
- Em `src/content/aulas.ts`: adicionar os campos `date`, `weekday`, `time` e `status` ("disponivel" ou "em-construcao") e incluir as entradas das aulas 02 a 06 sem conteúdo. As aulas em construção não ganham página própria. Se alguém abrir o endereço dela, aparece a mensagem de página não encontrada ou de "em construção".
- `src/routes/index.tsx` e `aulas.index.tsx` passam a mostrar os cards. O card da Aula 01 é um link; os demais não são clicáveis.
- Registrar as datas na memória do projeto e no roadmap, e criar um teste com as 6 datas e com a regra de que só a Aula 01 está disponível.
- Conferir no navegador em computador e celular.
