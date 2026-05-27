const form = document.getElementById('login-form');
const resultDiv = document.getElementById('result');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const login = document.getElementById('login').value;
    const remember = document.getElementById('remember').checked;
    
    const rememberStr = remember ? 'я тебе запам\'ятав' : 'я тебе не запам\'ятав';
    resultDiv.textContent = `Привіт, ${login}! ${rememberStr}.`;
});