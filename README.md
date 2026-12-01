# Story Blogpost semanal — Audaces

Fluxo para montar toda semana os **stories de blogpost** da Audaces no Figma: **5 telas (1080×1920), 4 copys**. Só mudam as fotos, a copy e os links. O design é fixo e fica em componentes no Figma.

## O que tem aqui

| Pasta | Conteúdo |
|---|---|
| `skill/stories-blogpost-semanal/SKILL.md` | Skill para o Claude: regras do formato, mapeamento copy → tela, fontes, negritos, enquadramento das fotos e limitações. |
| `figma-scripts/montar-semana.js` | Script (Plugin API do Figma) que monta a semana a partir dos componentes. Edite só o bloco `CONFIG`. |
| `exemplos/briefing-modelo.md` | Modelo de briefing semanal: copys, links e negritos. |
| `exemplos/semana-*.md` | Semanas já feitas, como referência. |
| `CHANGELOG.md` | Histórico de mudanças no modelo e nas regras. |

## Arquivo Figma

- **Design de BlogPost**: https://www.figma.com/design/daU3NzHPxHFDfIBKxGtNuW/Design-de-BlogPost (conta marketing@audaces.com)
- Páginas:
  - **📋 Modelo semanal**: seção pronta para duplicar e o cartão "Como usar"
  - **🧩 Componentes**: os 5 componentes-mestre, mais logo, botão de clique e link (variantes Contorno, Azul e Claro)
  - **Semana DD-MM**: uma página por semana

## Como usar toda semana (com o Claude)

1. No Figma, crie a página `Semana DD-MM`. As fotos são opcionais: se a página estiver vazia, o Claude baixa as imagens dos próprios artigos do blog e sobe no Figma. Se preferir fotos específicas, arraste-as para o canvas nomeadas **1 a 5** (1 = Tela 1 … 5 = Tela 5).
2. Mande a copy para o Claude junto com o link da página. O negrito some quando a copy é colada, então **mande também um print da copy formatada**: o Claude lê os negritos pela imagem. Outras opções: marcar `**assim**` no `exemplos/briefing-modelo.md` ou enviar o .docx.
3. O Claude monta as 5 telas a partir dos componentes. Ele aplica a copy e os negritos, enquadra as fotos, reduz a fonte quando o texto é longo e coloca as notas de link acima de cada tela.
4. Revise. Se precisar, peça ajustes como "inverte as fotos 4 e 5" ou "negrito em ...".
5. Exporte: selecione as 5 telas e clique em **Export** (PNG 1x já configurado).

> Os links do SharePoint no briefing não abrem do lado do Claude. Ou ele usa as imagens dos artigos do blog, ou você coloca as fotos no canvas.

### Mapeamento

| Copy | Tela | Componente |
|---|---|---|
| COPY 1 (título + subtítulo) | Tela 1 | `1 - Foto topo + título e subtítulo` |
| COPY 1 (texto de apoio) | Tela 2 | `2 - Texto + foto` |
| COPY 2 | Tela 3 | `3 - Foto + título (fundo escuro)` |
| COPY 3 | Tela 4 | `4 - Foto + título (fundo claro)` |
| COPY 4 (título + subtítulo) | Tela 5 | `5 - Título e subtítulo + foto` |

## Instalar ou atualizar a skill no Claude

Envie a pasta `skill/stories-blogpost-semanal` em **Configurações → Capacidades → Skills** no claude.ai. Se ela já existir, substitua pela versão daqui. Depois é só dizer "vamos fazer o story de blogpost da semana".

## Usar o script sem o Claude

1. No Figma: **Plugins → Development → New plugin… → Figma design → Run once** (ou use um plugin de "scripter").
2. Cole `figma-scripts/montar-semana.js`, preencha o `CONFIG` (`**palavra**` = negrito) e rode com a página da semana aberta.

## Regras rápidas

- **Negrito:** Sora ExtraBold nas Telas 1 e 5, Sora SemiBold nas Telas 3 e 4, Poppins Bold nos textos menores.
- **Texto longo:** diminua a fonte (Tela 2 até ~36px; subtítulo da Tela 5 até ~30px); não estique a caixa.
- **Foto que não cobre o espaço:** degradê sutil para a cor do fundo. **Foto grande:** reposicione o recorte.
- **Tela 5:** evite o assunto principal no canto superior esquerdo da foto, onde fica a seta.
- **Não altere** camadas marcadas "(não alterar)". Mudanças de design são feitas em 🧩 Componentes.

## Atualizando este repositório

Sempre que o modelo ou as regras mudarem, peça ao Claude para gerar os arquivos atualizados e suba pelo site do GitHub (**Add file → Upload files**), registrando a mudança no `CHANGELOG.md`.
