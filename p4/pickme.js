const addBtn = document.getElementById('add-color-btn');
const container = document.getElementById('palette-container');

addBtn.addEventListener('click', function() {
    const r = parseInt(document.getElementById('red-val').value) || 0;
    const g = parseInt(document.getElementById('green-val').value) || 0;
    const b = parseInt(document.getElementById('blue-val').value) || 0;
    
    if (r < 0 || r > 255 || g < 0 || g > 255 || b < 0 || b > 255) {
        alert('Значення мають бути в діапазоні від 0 до 255!');
        return;
    }
    
    const rgbStr = `RGB (${r}, ${g}, ${b})`;
    
    const card = document.createElement('div');
    card.className = 'color-card';
    
    const view = document.createElement('div');
    view.className = 'color-view';
    view.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    
    const text = document.createElement('div');
    text.className = 'color-text';
    text.textContent = rgbStr;
    
    card.append(view, text);
    container.append(card);
});