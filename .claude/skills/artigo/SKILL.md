---
name: artigo
description: Escreve ou revisa um artigo do blog deste portfólio, com estrutura de copy e fatos verificados. Use sempre que pedirem um artigo, post ou texto para o blog, ou para melhorar um já publicado.
---

# Artigo do blog

Leitor: recrutador técnico, líder de engenharia ou cliente. Em poucos segundos precisa entender o problema; ao fim, confiar que Matheus sabe resolvê-lo.

## 1. Fatos antes do texto

- Toda afirmação sobre o que Matheus fez, mediu ou decidiu vem de uma fonte: código, README, issue ou resposta dele.
- Sem fonte, pergunte: qual era o problema, o que você fez, o que deu errado, qual foi o resultado (com número, se houver), o que pode ser público.
- Sem resposta, o texto vira artigo técnico com "exemplo didático" dito com essas palavras. Nunca invente cliente, número, prazo ou bastidor.
- Não publique dado interno de empregador ou cliente, nem nome de terceiro sem autorização.
- Código no texto precisa ter sido executado ou copiado do repositório. A saída mostrada é a saída real.

## 2. Estrutura

1. **Título:** a dor ou o ganho, concreto. "Seu if de status está em seis lugares" ganha de "Introdução ao DDD".
2. **Linha fina** (`article__lead`): o que o leitor leva, em uma frase.
3. **Gancho:** uma cena ou consequência que o leitor reconhece. Sem "Nos dias de hoje".
4. **Problema e custo:** por que a solução óbvia falha.
5. **Virada:** a ideia central, em uma frase.
6. **Prova:** código, passos ou dados, do simples ao detalhe.
7. **Quando não usar:** o limite honesto. É o que separa engenheiro de vendedor.
8. **Para levar:** três itens acionáveis.
9. **Chamada:** um convite específico ao tema.

## 3. Voz

Primeira pessoa, português do Brasil, frases curtas, um assunto por parágrafo, subtítulos que contam a história sozinhos. Persuasão vem do concreto: corte "robusto", "poderoso", "revolucionário" e promessas sem prova. 300 a 900 palavras: o tamanho que o assunto sustentar.

## 4. Publicar no site

- `artigos/<slug>.html`: copie um artigo existente e troque `<title>`, metas, `og:url` e o `<article>`.
- Entrada em `articles` (`assets/js/data.js`), do mais recente para o mais antigo.
- Confira no navegador em 360px e desktop, nos dois temas.
- O push publica o site. Entregue como rascunho e só publique com o OK de Matheus sobre o texto.

## 5. Revisão final

- O primeiro parágrafo faria você continuar lendo?
- Cada afirmação sobre Matheus tem fonte?
- Lendo só título e subtítulos, dá para entender o argumento?
- Alguma frase serviria em qualquer outro artigo? Apague.
