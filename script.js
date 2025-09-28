document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('verificationForm');
    const accountNameInput = document.getElementById('accountName');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const verifyButton = document.querySelector('.verify-button');

    // (MỚI) Hằng số tài khoản/mật khẩu cố định
    const ALLOWED_ACCOUNT = 'deletetool';
    const ALLOWED_PASSWORD = 'Tool123@';

    // Toggle password visibility
    if (togglePasswordBtn && passwordInput) {
        togglePasswordBtn.addEventListener('click', function() {
            const eyeIcon = this.querySelector('.eye-icon');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                eyeIcon.textContent = '🙈';
            } else {
                passwordInput.type = 'password';
                eyeIcon.textContent = '👁️';
            }
        });
    }

    // (SỬA) Form submission: bỏ validate cũ, so khớp tuyệt đối
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        clearMessages();

        const accountName = accountNameInput.value.trim();
        const password = passwordInput.value;

        if (accountName === '' || password === '') {
            showError('Vui lòng nhập đầy đủ tài khoản và mật khẩu');
            return;
        }

        if (accountName !== ALLOWED_ACCOUNT || password !== ALLOWED_PASSWORD) {
            showError('Thông tin đăng nhập không hợp lệ');
            return;
        }

        verifyButton.textContent = 'Đang đăng nhập...';
        verifyButton.disabled = true;

        setTimeout(() => {
            verifyButton.textContent = 'Đăng nhập';
            verifyButton.disabled = false;
            showSuccess('Đăng nhập thành công! Đang chuyển trang...');
            setTimeout(() => {
                window.location.href = `second.html?account=${encodeURIComponent(ALLOWED_ACCOUNT)}`;
            }, 800);
        }, 1000);
    });

    // XÓA các listener gợi ý từng ký tự cho account/password
    // accountNameInput.addEventListener('input', ... );
    // passwordInput.addEventListener('input', ... );

    // Thay bằng tối giản: chỉ trim khoảng trắng đầu/cuối
    accountNameInput.addEventListener('blur', () => {
        accountNameInput.value = accountNameInput.value.trim();
    });
    passwordInput.addEventListener('blur', () => {
        passwordInput.value = passwordInput.value.trim();
    });

    // (VÔ HIỆU) Các hàm validate cũ không còn dùng:
    // validateAccountName, validatePassword, getAccountValidationError, getPasswordValidationError

    // Validation functions
    function validateAccountName(accountName) {
        if (accountName.length < 6 || accountName.length > 10) return false;
        return /^[a-zA-Z0-9_]+$/.test(accountName);
    }

    function validatePassword(password) {
        if (password.length < 6) return false;
        if (!/[0-9]/.test(password)) return false;
        if (!/[A-Z]/.test(password)) return false;
        return true;
    }

    function getAccountValidationError(accountName) {
        if (accountName.length < 6) return 'Tên tài khoản phải có ít nhất 6 ký tự';
        if (accountName.length > 10) return 'Tên tài khoản không được vượt quá 10 ký tự';
        if (!/^[a-zA-Z0-9_]+$/.test(accountName)) return 'Tên tài khoản chỉ được chứa chữ cái, số và dấu gạch dưới (_)';

        return 'Tên tài khoản không hợp lệ';
    }

    function getPasswordValidationError(password) {
        if (password.length < 6) return 'Mật khẩu phải có ít nhất 6 ký tự';
        if (!/[0-9]/.test(password)) return 'Mật khẩu phải chứa ít nhất 1 chữ số';
        if (!/[A-Z]/.test(password)) return 'Mật khẩu phải chứa ít nhất 1 chữ cái viết hoa';

        return 'Mật khẩu không hợp lệ';
    }

    function showError(message) {
        clearMessages();
        const div = document.createElement('div');
        div.className = 'error-message';
        div.style.cssText = `
            color:#e53e3e;background:rgba(229,62,62,0.1);border:1px solid rgba(229,62,62,0.3);
            padding:10px;border-radius:8px;margin-bottom:15px;font-size:14px;
        `;
        div.textContent = message;
        form.insertBefore(div, form.firstChild);
        setTimeout(()=>div.remove(),5000);
    }

    function showSuccess(message) {
        clearMessages();
        const div = document.createElement('div');
        div.className = 'success-message';
        div.style.cssText = `
            color:#38a169;background:rgba(56,161,105,0.1);border:1px solid rgba(56,161,105,0.3);
            padding:10px;border-radius:8px;margin-bottom:15px;font-size:14px;
        `;
        div.textContent = message;
        form.insertBefore(div, form.firstChild);
        setTimeout(()=>div.remove(),5000);
    }

    function clearMessages() {
        form.querySelectorAll('.error-message,.success-message').forEach(el=>el.remove());
    }
});