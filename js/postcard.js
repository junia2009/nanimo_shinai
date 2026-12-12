// 開いているページだけを、端末の中で一枚の絵はがきにする。
$('saveBtn').addEventListener('click', async () => {
  const page = $('pages').children[pageIdx];
  const img = page.querySelector('img');
  const gift = page.querySelector('.gift');
  $('saveBtn').disabled = true;
  $('saveStatus').textContent = '';
  try {
    if (img) await img.decode();
    const paper = document.createElement('canvas');
    const ctx = paper.getContext('2d');
    const font = '32px "Klee One", "Yu Mincho", serif';
    ctx.font = font;
    const rows = [];
    for (const sentence of page.querySelector('.lines').innerText.split('\n')) {
      let line = '';
      for (const ch of sentence) {
        if (ctx.measureText(line + ch).width > 766 && !'。、！？」'.includes(ch)) {
          rows.push(line);
          line = '';
        }
        line += ch;
      }
      rows.push(line);
    }
    const top = img ? 730 : 142;
    paper.width = 920;
    paper.height = top + rows.length * 66 + 94;
    ctx.fillStyle = '#fffcf2';
    ctx.fillRect(0, 0, paper.width, paper.height);
    ctx.fillStyle = '#244844';
    ctx.font = '600 ' + font;
    const heading = page.querySelector('h3');
    ctx.fillText(heading.firstChild.textContent, 60, 78);
    ctx.textAlign = 'right';
    ctx.font = '27px "Klee One", serif';
    ctx.fillText(heading.querySelector('span').textContent, 860, 78, 460);
    if (img) ctx.drawImage(img, 60, 118, 800, 560);
    ctx.textAlign = 'left';
    ctx.font = font;
    rows.forEach((line, i) => {
      const y = top + i * 66;
      ctx.fillStyle = '#303943';
      ctx.fillText(line, 60, y, 800);
      ctx.fillStyle = '#bdd4d8';
      ctx.fillRect(60, y + 16, 800, 2);
    });
    if (gift) ctx.drawImage(gift, 60, paper.height - 119, 86, 86);
    ctx.fillStyle = '#52756b';
    ctx.font = '26px "Klee One", serif';
    ctx.fillText('なにもしない', 699, paper.height - 50);
    const a = document.createElement('a');
    a.download = 'なにもしない-' + heading.firstChild.textContent + '.png';
    a.href = paper.toDataURL('image/png');
    a.click();
  } catch {
    $('saveStatus').textContent = '絵日記を画像にできませんでした。';
  } finally {
    $('saveBtn').disabled = false;
  }
});
