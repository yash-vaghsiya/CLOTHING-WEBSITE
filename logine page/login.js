const form = document.getElementById('loginForm');
const email = document.getElementById('email');
const pass = document.getElementById('password');
const rem = document.getElementById('rememberMe');

document.addEventListener('DOMContentLoaded', () => {
    const e = localStorage.getItem('email') || sessionStorage.getItem('email');
    const p = localStorage.getItem('password') || sessionStorage.getItem('password');
    if (e && p) {
        email.value = e;
        pass.value = p;
        rem.checked = !!localStorage.getItem('email');
    }
});

form.addEventListener('submit', e => {
    e.preventDefault();
    if (rem.checked) {
        localStorage.setItem('email', email.value);
        localStorage.setItem('password', pass.value);
    } else {
        sessionStorage.setItem('email', email.value);
        sessionStorage.setItem('password', pass.value);
        localStorage.clear();
    }
});
