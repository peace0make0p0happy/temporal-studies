(() => {
  const trigger = document.querySelector('.contact-open');
  const modal = document.createElement('dialog');
  modal.className = 'contact-dialog';
  modal.setAttribute('aria-labelledby', 'contact-title');
  modal.innerHTML = `
    <h2 id="contact-title">時間研究所へのお問い合わせ</h2>
    <p>研究やアプリに関するご質問・ご感想等をメールでお送りください。</p>
    <a class="contact-compose">メール作成画面を開く</a>
    <input readonly aria-label="お問い合わせ先のメールアドレス">
    <button type="button" class="contact-copy">アドレスをコピー</button>
    <div role="status"></div>
    <form method="dialog"><button>閉じる</button></form>`;
  document.body.append(modal);

  const compose = modal.querySelector('a');
  const field = modal.querySelector('input');
  const status = modal.querySelector('[role="status"]');
  trigger.addEventListener('click', () => {
    const address = ['temporal.studies.lab', 'gmail.com'].join('@');
    field.value = address;
    compose.href = 'mailto:' + address + '?subject=' + encodeURIComponent('時間研究所へのお問い合わせ');
    status.textContent = '';
    modal.showModal();
  });
  modal.addEventListener('close', () => {
    field.value = '';
    compose.removeAttribute('href');
  });
  modal.querySelector('.contact-copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(field.value);
      status.textContent = 'アドレスをコピーしました。';
    } catch {
      field.focus();
      field.select();
      status.textContent = '選択したアドレスを手動でコピーしてください。';
    }
  });
  trigger.hidden = false;
})();
