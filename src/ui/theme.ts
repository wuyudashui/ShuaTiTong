import { store } from '../state';

const skins = [
  ['classic', '经典蓝', '#355cde', '#eef1ff'],
  ['clay', '暖陶白', '#ac4c2a', '#f8eade'],
  ['mint', '青瓷绿', '#096959', '#daeee6'],
  ['iris', '暮山紫', '#6451a4', '#ede9fa'],
  ['dark', '深色', '#c4cbff', '#1c2237'],
] as const;

export function applyTheme(): void {
  let { skin, isDark } = store.state;
  try {
    skin = localStorage.getItem('shuatitong_skin') ?? skin;
  } catch { /* Storage may be disabled. Keep the in-memory choice. */ }
  const current = skins.find(([id]) => id === skin) ?? skins[isDark ? 4 : 0];
  document.documentElement.dataset.skin = current[0];
  document.documentElement.classList.toggle('dark', current[0] === 'dark');
  document.getElementById('themeBtn')?.setAttribute('title', '皮肤 · ' + current[1]);
}

export function initTheme(btn: HTMLElement): void {
  applyTheme();
  btn.addEventListener('click', () => {
    const dialog = document.createElement('dialog');
    dialog.className = 'utility-dialog';
    dialog.setAttribute('aria-labelledby', 'skinTitle');
    dialog.innerHTML =
      '<form method="dialog"><button class="utility-close" aria-label="关闭">×</button></form><h2 id="skinTitle">皮肤</h2>';
    for (const [id, label, ink, bg] of skins) {
      const item = document.createElement('button');
      item.className = 'skin-option';
      item.dataset.skin = id;
      const selected = id === document.documentElement.dataset.skin;
      item.setAttribute('aria-pressed', String(selected));
      item.innerHTML =
        '<span style="background:' +
        bg +
        ';color:' +
        ink +
        '">Aa</span>' +
        label +
        (selected ? '<small>使用中</small>' : '');
      item.onclick = () => {
        store.update({ skin: id, isDark: id === 'dark' });
        try {
          localStorage.setItem('shuatitong_skin', id);
        } catch {
          window.dispatchEvent(new Event('storage-save-failed'));
        }
        applyTheme();
        store.save();
        dialog.close();
      };
      dialog.append(item);
    }
    dialog.onclose = () => dialog.remove();
    document.body.append(dialog);
    dialog.showModal();
  });
}
