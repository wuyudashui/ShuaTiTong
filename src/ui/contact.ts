// Public static builds use a user-confirmed mail draft. No mail service
// credentials, student records or device identifiers are needed.
export function initContact(): void {
  document.addEventListener('click', (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[data-contact]');
    if (!link) return;
    event.preventDefault();
    const dialog = document.createElement('dialog');
    dialog.className = 'utility-dialog';
    dialog.id = 'contactAuthor';
    dialog.setAttribute('aria-labelledby', 'contactTitle');
    dialog.innerHTML = `
      <form method="dialog"><button class="utility-close" aria-label="关闭">×</button></form>
      <h2 id="contactTitle">联系作者</h2>
      <form id="contactForm">
        <label>你的邮箱<input type="email" required maxlength="254" autocomplete="email" placeholder="name@example.com"></label>
        <label>留言内容<textarea required rows="5" maxlength="1500" placeholder="请描述问题或建议，不要填写密码、API Key 或学号。"></textarea></label>
        <p>只整理你填写的内容，不附带题库和学习记录。</p>
        <button class="btn-primary">预览留言</button>
      </form>
      <section hidden>
        <pre></pre>
        <p>请在邮件应用中确认收件人并发送。若未安装邮件应用，可复制留言后自行发送。</p>
        <a class="btn-primary" id="openDraft">打开邮件草稿</a>
        <button class="btn-outline" id="editContact">返回修改</button>
        <details><summary>无法打开邮箱？</summary><p>收件人　<span></span></p></details>
      </section>`;
    const form = dialog.querySelector<HTMLFormElement>('#contactForm')!;
    const preview = dialog.querySelector('section')!;
    const text = form.querySelector('textarea')!;
    text.oninput = () => text.setCustomValidity(text.value.trim() ? '' : '请填写留言内容');
    form.onsubmit = (e) => {
      e.preventDefault();
      const body =
        '你的邮箱：' +
        form.querySelector('input')!.value.trim() +
        '\r\n\r\n留言内容：\r\n' +
        text.value.trim();
      preview.querySelector('pre')!.textContent = body;
      preview.querySelector('span')!.textContent = link.href.slice('mailto:'.length);
      preview.querySelector('a')!.href =
        link.href +
        '?subject=' +
        encodeURIComponent('刷题通 · 咨询与反馈') +
        '&body=' +
        encodeURIComponent(body);
      form.hidden = true;
      preview.hidden = false;
    };
    dialog.querySelector<HTMLButtonElement>('#editContact')!.onclick = () => {
      preview.hidden = true;
      form.hidden = false;
      text.focus();
    };
    dialog.onclose = () => dialog.remove();
    document.body.append(dialog);
    dialog.showModal();
  });
}
