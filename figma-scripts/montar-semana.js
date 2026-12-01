// Monta a semana do Story Blogpost a partir dos componentes.
// Rode com a página "Semana DD-MM" aberta no Figma. Edite só o bloco CONFIG.
// Negrito: use **texto** nas strings (Sora ExtraBold/SemiBold ou Poppins Bold, conforme a tela).
// crop: tx = quanto deslocar o recorte para a direita (0 = esquerda). Ajuste fino depois no Figma.

const CONFIG = {
  utm: '?utm_source=Instagram&utm_medium=social&utm_campaign=story',
  telas: [
    { slug: 'taxa-blusinhas', foto: '1', tx: 0.36,
      titulo: 'Tudo sobre o fim da **taxa das blusinhas** e seu impacto',
      subtitulo: 'Veja qual é o impacto do fim da taxa para as confecções de moda brasileiras' },
    { slug: 'taxa-blusinhas', foto: '2', tx: 0.42,
      texto: 'Confira o artigo e descubra como **otimizar seus processos produtivos** e **lucrar mais**.' },
    { slug: 'integracao-dados', foto: '3', tx: 0.27,
      titulo: 'Por que adotar **integração de dados** na **criação de moda**?' },
    { slug: 'molde-digital', foto: '5', tx: 0.25,
      titulo: 'O que é e como inserir o **molde digital** na sua confecção?' },
    { slug: 'ficha-tecnica-moda', foto: '4', tx: 0.33,
      titulo: 'Aprenda como criar uma **ficha técnica de moda** sem erros',
      subtitulo: 'A ficha técnica de moda é um elemento fundamental para o sucesso da sua coleção de moda. Conheça os principais tipos e saiba como **criar em 6 passos!**' },
  ],
};

// ---------------------------------------------------------------------------
async function main() {
const BOLD = [ ['Sora','ExtraBold'], null, ['Sora','SemiBold'], ['Sora','SemiBold'], ['Sora','ExtraBold'] ];
const FONTS = [['Sora','Regular'],['Sora','SemiBold'],['Sora','ExtraBold'],['Poppins','Regular'],['Poppins','Medium'],['Poppins','Bold']];
await Promise.all(FONTS.map(([family, style]) => figma.loadFontAsync({ family, style })));

const page = figma.currentPage;
const compPage = figma.root.children.find(p => p.name.includes('Componentes'));
await compPage.loadAsync();
const comps = compPage.findAllWithCriteria({ types: ['COMPONENT'] })
  .filter(c => c.name.startsWith('Story Blogpost /'))
  .sort((a, b) => a.name.localeCompare(b.name));

const hex = h => ({ r: parseInt(h.slice(1,3),16)/255, g: parseInt(h.slice(3,5),16)/255, b: parseInt(h.slice(5,7),16)/255 });
const parse = (str, regular, bold) => str.split('**').map((s, i) => [s, ...(i % 2 ? bold : regular)]);
function setRuns(t, runs) {
  t.characters = runs.map(r => r[0]).join('');
  let i = 0;
  for (const [s, family, style] of runs) { if (s.length) t.setRangeFontName(i, i + s.length, { family, style }); i += s.length; }
}
function imageOf(name) {
  const n = page.findOne(x => x.name.split(' ')[0] === name && 'fills' in x && x.fills.some && x.fills.some(f => f.type === 'IMAGE'));
  if (!n) throw new Error('Foto "' + name + '" não encontrada no canvas');
  const f = n.fills.find(f => f.type === 'IMAGE');
  return { hash: f.imageHash, w: n.width, h: n.height };
}

for (const n of [...page.children]) if (n.name.startsWith('Stories_Blogpost_Tela-') || n.name === 'link do story') n.remove();

const created = [];
for (let i = 0; i < 5; i++) {
  const cfg = CONFIG.telas[i];
  const ins = comps[i].createInstance(); page.appendChild(ins);
  ins.x = 300 + i * 1180; ins.y = 0; ins.name = 'Stories_Blogpost_Tela-' + (i + 1);
  ins.exportSettings = [{ format: 'PNG', constraint: { type: 'SCALE', value: 1 } }];

  const note = figma.createText(); note.fontName = { family: 'Poppins', style: 'Regular' }; note.fontSize = 22;
  note.characters = 'Link: https://audaces.com/pt-br/blog/' + cfg.slug + CONFIG.utm;
  note.fills = [{ type: 'SOLID', color: hex('#5A6B85') }];
  page.appendChild(note); note.textAutoResize = 'HEIGHT'; note.resize(1080, note.height);
  note.x = ins.x; note.y = -110; note.name = 'link do story';

  const q = name => ins.findOne(n => n.name === name);
  if (cfg.titulo) setRuns(q('título'), parse(cfg.titulo, ['Sora','Regular'], BOLD[i]));
  if (cfg.subtitulo) {
    const sub = q('subtítulo');
    setRuns(sub, parse(cfg.subtitulo, ['Poppins', i === 0 ? 'Medium' : 'Regular'], ['Poppins','Bold']));
    if (i === 4) { const blk = q('texto'); while (blk.y + blk.height > 745 && sub.fontSize > 30) sub.fontSize -= 1; }
  }
  if (cfg.texto) {
    const t = q('texto');
    setRuns(t, parse(cfg.texto, ['Poppins','Regular'], ['Poppins','Bold']));
    t.fontSize = 52; while (t.y + t.height > 800 && t.fontSize > 36) t.fontSize -= 2;
  }

  // Foto: recorte CROP sem distorcer
  const img = imageOf(cfg.foto);
  const slot = q('FOTO (trocar imagem aqui)');
  const W = img.w / img.h, w = slot.width / slot.height;
  const transform = w < W ? [[w / W, 0, cfg.tx], [0, 1, 0]] : [[1, 0, 0], [0, W / w, cfg.ty || 0]];
  slot.fills = [{ type: 'IMAGE', imageHash: img.hash, scaleMode: 'CROP', imageTransform: transform }];
  created.push(ins.id);
}
return { created };
}

main()
  .then(r => figma.closePlugin('Semana montada: ' + r.created.length + ' telas'))
  .catch(e => figma.closePlugin('Erro: ' + e.message));
