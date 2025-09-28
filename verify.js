document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('verifyOnlyForm');
    const accountNameInput = document.getElementById('accountName');
    const ALLOWED_ACCOUNT = 'deletetool';

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        clearMessages();
        const accountName = accountNameInput.value.trim();
        if (!accountName) {
            showError('Vui lòng nhập tên tài khoản');
            return;
        }
        if (accountName !== ALLOWED_ACCOUNT) {
            showError('Tên tài khoản không đúng');
            return;
        }
        const btn = form.querySelector('.verify-button');
        btn.disabled = true;
        btn.textContent = 'Đang xác minh...';
        setTimeout(() => {
            btn.disabled = false;
            btn.textContent = 'Xác minh';
            showSuccess('Thành công! Đang chuyển tiếp...');
            setTimeout(()=>{
                window.location.href = `security-info.html?account=${encodeURIComponent(ALLOWED_ACCOUNT)}`;
            },700);
        }, 900);
    });

    function showError(message) {
        clearMessages();
        const div = document.createElement('div');
        div.className = 'error-message';
        div.style.cssText = `color:#e53e3e;background:rgba(229,62,62,0.1);border:1px solid rgba(229,62,62,0.3);padding:10px;border-radius:8px;margin-bottom:15px;font-size:14px;`;
        div.textContent = message;
        form.insertBefore(div, form.firstChild);
        setTimeout(()=>div.remove(),4000);
    }
    function showSuccess(message) {
        clearMessages();
        const div = document.createElement('div');
        div.className = 'success-message';
        div.style.cssText = `color:#38a169;background:rgba(56,161,105,0.1);border:1px solid rgba(56,161,105,0.3);padding:10px;border-radius:8px;margin-bottom:15px;font-size:14px;`;
        div.textContent = message;
        form.insertBefore(div, form.firstChild);
        setTimeout(()=>div.remove(),4000);
    }
    function clearMessages() {
        form.querySelectorAll('.error-message,.success-message').forEach(el=>el.remove());
    }
});