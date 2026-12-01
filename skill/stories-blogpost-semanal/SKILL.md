---
name: stories-blogpost-semanal
description: Montar a semana do Story Blogpost da Audaces no Figma (5 telas, 4 copys): aplica copy, negritos, fotos e links no modelo de componentes.
---

# Story Blogpost semanal (Audaces) — Figma

Formato fixo de stories do blog, toda semana: **5 telas 1080×1920, 4 copys**. Só mudam fotos, copy e links. O design vive em componentes no Figma; a semana é montada com instâncias.

Repositório de referência: https://github.com/MKTAudaces/Story_Blogpost

## Arquivo Figma
- Arquivo "Design de BlogPost", fileKey: `daU3NzHPxHFDfIBKxGtNuW` (conta marketing@audaces.com)
- Páginas:
  - **📋 Modelo semanal**: seção "Semana DD-MM (duplique esta seção)" com 5 instâncias + cartão "Como usar".
  - **🧩 Componentes**: os 5 componentes-mestre + elementos (Logo, Botão clique, Link audaces.com com variantes Contorno/Azul/Claro e propriedade de texto URL). NÃO editar sem pedido explícito.
  - **Semana DD-MM**: uma página por semana (o usuário cria a página e coloca as fotos).
- Componentes (nomes): `Story Blogpost / 1 - Foto topo + título e subtítulo`, `/ 2 - Texto + foto`, `/ 3 - Foto + título (fundo escuro)`, `/ 4 - Foto + título (fundo claro)`, `/ 5 - Título e subtítulo + foto`. Localize por nome e ordene por nome (IDs podem mudar).

## Entrada esperada do usuário
- Link da página `Semana DD-MM` no Figma (as fotos estão nela).
- COPY 1 (link) → título + subtítulo (Tela 1) e texto de apoio (Tela 2)
- COPY 2 (link) → título (Tela 3, foto + fundo escuro)
- COPY 3 (link) → título (Tela 4, foto + fundo claro)
- COPY 4 (link) → título + subtítulo (Tela 5)
- Negritos — fonte preferida: **print da copy** (screenshot do documento/Teams com a formatação). Leia o peso de cada trecho na imagem e aplique exatamente (ex. semana 01-12: "Como **calcular** a **depreciação de máquinas** de equipamentos", "**Como fazer moldes de roupa** de maneira simples e ágil?"). Alternativas: briefing com `**palavra**` ou arquivo .docx. Se algum trecho ficar ambíguo no print, aplique o mais provável e pergunte.
- Lista de negritos por copy (palavras exatas). Copiar/colar perde o negrito. Se a lista não vier, monte com negritos sugeridos e peça confirmação na resposta, listando tela por tela. O usuário costuma destacar a primeira expressão do título + o tema (ex.: "**Erros comuns** ... **ficha técnica**", "**Melhores** ... **tecido de algodão**").
- Negritos do texto da Tela 2 e do subtítulo da Tela 5 só mudam se o usuário pedir.
- Fotos — caminho automático (padrão quando o canvas está vazio): baixe as imagens dos próprios artigos em audaces.com (`og:image` + imagens `wp-content/uploads/AAAA/MM/<slug>-*.webp` do corpo do post; ignore banners e dropdowns). Monte uma folha de contato, escolha 5 (Telas 1 e 2 vêm do artigo da COPY 1, use fotos diferentes), converta para JPG e envie com `upload_assets` (count 5, `currentPageId` da página da semana), POST multipart com arquivos `1.jpg`…`5.jpg` (o nome vira a camada). Diga quais fotos usou.
- Fotos — caminho manual: o usuário arrasta as imagens para o canvas e nomeia 1–5 (às vezes aparecem como "1 1", "2 1": use o primeiro número). Confira o conteúdo de cada uma (screenshot) e case pela copy; avise se trocar. O usuário pode pedir para inverter fotos depois.
- Os links do SharePoint no briefing NÃO são acessíveis (exigem login e o host é bloqueado). Use só as fotos do canvas.
- Nomes de arquivo antigos do PSD: Op3_slide1 = Tela 1, Op3_slide2 = Tela 2, Op2 foto e fundo escuro = Tela 3, Op2 foto e fundo claro = Tela 4, Op1 = Tela 5.

## Passo a passo
1. Carregue as skills figma-use (+ figma-generate-design) e crie a sessão Figma com o fileKey.
2. Na página da semana, remova instâncias/notas de tentativas anteriores (`Stories_Blogpost_Tela-*`, `link do story`) para o script ser seguro de repetir. Crie 5 instâncias (x = 300 + i×1180, y=0), nomes `Stories_Blogpost_Tela-1..5`, export PNG 1x. Acima de cada tela (y=-110, fora da arte) uma nota `Link: <url com UTM>` (Poppins 22, #5A6B85, largura 1080), nome `link do story`.
3. Textos (override nas instâncias; carregue as fontes antes): `t.characters = ...` e depois `setRangeFontName` por trecho.
   - Tela 1 título: Sora 74.88, regular + **Sora ExtraBold** nos negritos. Subtítulo: Poppins Medium 41.6, sem negrito.
   - Tela 2 texto: Poppins Regular + **Poppins Bold**, largura 655. Comece em 52px; se a base passar de ~800px (foto começa em 879), reduza de 2 em 2 até caber (mínimo ~36).
   - Telas 3 e 4 título: Sora 97.76, regular + **Sora SemiBold**. Tela 3 texto #FAF9F6, Tela 4 texto #003D99.
   - Tela 5 título: Sora 68.64 + **Sora ExtraBold**; subtítulo Poppins 39.52 + **Poppins Bold**. Base do bloco `texto` ≤ ~745px (fundo começa em 760); se passar, reduza o subtítulo de 1 em 1 (mínimo ~30).
   - Título + subtítulo (Telas 1 e 5) estão em auto-layout (`texto`): o subtítulo acompanha sozinho.
4. Fotos: pegue o `imageHash` do retângulo da foto no canvas e aplique como fill na camada `FOTO (trocar imagem aqui)` da instância.
   - Em instância NÃO dá para mover/redimensionar filhos (erro "relative-transform cannot be overridden"). Só troque o fill.
   - Use `scaleMode:'CROP'` e `imageTransform [[cw,0,tx],[0,ch,ty]]`. Para slot w×h e imagem W×H: se w/h < W/H → `ch=1, cw=(w/h)/(W/H)`, escolha `tx` em [0, 1-cw] para enquadrar o assunto; senão `cw=1, ch=(W/H)/(w/h)` e ajuste `ty`. Nunca distorça.
   - Tela 1: FOTO 1080×1240 em (0,0); só ~0–800 aparece (mais faixa à esquerda). Degradê `degradê (não alterar)` y=980, h=260 → #003D99.
   - Tela 2: FOTO vetor 1138×1342 em (115,879); visível só ~85% da largura (esquerda) e ~78% da altura (topo). Enquadre a pessoa/objeto principal à esquerda.
   - Telas 3 e 4: FOTO 1163.5×1110 em (-16,-14), sem raio; máscara alpha em degradê suave (opaca até 50%, 0 em 100%), sem "corte" na base.
   - Tela 5: FOTO cobre a forma inteira (977.8×1262.9 em (50.6,858.6), mascarada). Recorte no canto superior esquerdo (~30% da largura × 22% da altura) onde fica a seta: evite rostos/assunto principal ali.
   - Regra geral: se faltar imagem, degradê sutil para a cor do fundo; se sobrar, reposicione o recorte para caber o assunto principal.
   - Avise se alguma foto tiver baixa resolução para o espaço (ex.: < ~1000px de largura).
5. Confira com screenshot cada tela (texto encostando, negritos certos, cortes de degradê, rostos escondidos pela máscara) e corrija.
6. Mova as fotos originais para uma fileira abaixo das telas (y ≈ 2300) para organizar a página.
7. Resposta final curta: o que foi aplicado, trocas de foto, fontes reduzidas, negritos sugeridos (se a lista não veio) e pendências.

## Paleta e fontes
- Azul fundo #003D99 · Azul vivo #0066FF / #0266FD · Navy #00253D · Off-white #FAF9F6 · Texto pill claro #1A1A1A · Pill azul #1F58AD · Seta #C6EDFF.
- Fontes: Sora (Regular, SemiBold, ExtraBold) e Poppins (Regular, Medium, Bold). Line-height 120%.

## Limitações conhecidas
- SharePoint é bloqueado (403, exige login). `upload_assets` (mcp.figma.com) e audaces.com funcionam (testado em 01-12). Se o upload falhar, volte ao caminho manual: o usuário arrasta as fotos no canvas (nomeadas 1–5) e você reaproveita o imageHash.
- `figma.createImageAsync` não é suportado no `use_figma`.
- Não transcreva imagens em base64 longas para `figma.createImage` (erros de cópia).
- Não use propriedades de texto de componente para títulos com negrito misto (perde o negrito); edite o texto direto na instância.
- Sem acesso de escrita ao GitHub: para atualizar o repositório, gere os arquivos e o usuário faz o upload pelo site.
