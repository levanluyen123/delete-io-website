document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('secondForm');
  const accountNameInput = document.getElementById('accountName');
  const button = form.querySelector('.verify-button');

  form.addEventListener('submit', e => {
    e.preventDefault();
    clearMessages();
    const accountName = accountNameInput.value.trim();
    if (!accountName) { showError('Vui lòng nhập tên tài khoản'); return; }
    if (accountName.length < 6) { showError('Tên tài khoản phải >= 6 ký tự'); return; }
    button.disabled = true; button.textContent = 'Đang xác minh...';
    setTimeout(()=>{
      button.disabled = false; button.textContent = 'Xác minh';
      showSuccess('Xác minh thành công! Chuyển tiếp...');
      setTimeout(()=>{ window.location.href = `security-info.html?account=${encodeURIComponent(accountName)}`; }, 700);
    }, 900);
  });

  function showError(msg){ createMsg(msg,'#e53e3e','rgba(229,62,62,0.1)','rgba(229,62,62,0.3)'); }
  function showSuccess(msg){ createMsg(msg,'#38a169','rgba(56,161,105,0.1)','rgba(56,161,105,0.3)'); }
  function clearMessages(){ form.querySelectorAll('.inline-msg').forEach(n=>n.remove()); }
  function createMsg(text,color,bg,border){ clearMessages(); const div=document.createElement('div'); div.className='inline-msg'; div.style.cssText=`color:${color};background:${bg};border:1px solid ${border};padding:10px;border-radius:8px;margin-bottom:15px;font-size:14px;`; div.textContent=text; form.insertBefore(div, form.firstChild); setTimeout(()=>div.remove(),5000); }
});