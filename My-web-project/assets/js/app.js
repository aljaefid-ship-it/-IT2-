
function showMessage(id, text, ok=true) {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = text;
    el.style.color = ok ? 'green' : 'red';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('su-name').value.trim();
      const email = document.getElementById('su-email').value.trim().toLowerCase();
      const pass = document.getElementById('su-pass').value;
      const pass2 = document.getElementById('su-pass2').value;

      if (!name  !email  !pass) {
        showMessage('signup-msg', 'الرجاء ملء كل الحقول.', false);
        return;
      }
      if (pass !== pass2) {
        showMessage('signup-msg', 'كلمتا المرور غير متطابقتين.', false);
        return;
      }

      const users = JSON.parse(localStorage.getItem('dy_users') || '[]');
      if (users.some(u => u.email === email)) {
        showMessage('signup-msg', 'هذا البريد مستخدم مسبقًا.', false);
        return;
      }

      users.push({name, email, pass});
      localStorage.setItem('dy_users', JSON.stringify(users));
      showMessage('signup-msg', 'تم إنشاء الحساب بنجاح.', true);
      signupForm.reset();
    });
  }

  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('li-email').value.trim().toLowerCase();
      const pass = document.getElementById('li-pass').value;
      const users = JSON.parse(localStorage.getItem('dy_users') || '[]');
      const user = users.find(u => u.email === email && u.pass === pass);
      if (user) {
        showMessage('login-msg', 'تم تسجيل الدخول. أهلاً ' + user.name);
        localStorage.setItem('dy_current', JSON.stringify({email: user.email, name: user.name}));
      } else {
        showMessage('login-msg', 'بيانات غير صحيحة.', false);
      }
    });
  }
});