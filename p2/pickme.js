const form = document.getElementById('reg-form');
const msgDiv = document.getElementById('msg');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const pass = document.getElementById('pass').value;
    const repeatPass = document.getElementById('repeat-pass').value;
    
    if (pass !== repeatPass) {
        msgDiv.style.color = 'red';
        msgDiv.textContent = 'Помилка: паролі не збігаються!';
        return;
    }
    
    msgDiv.style.color = 'green';
    msgDiv.textContent = `На пошту ${email} надіслано лист із підтвердженням.`;
    form.reset();
});