const form = document.getElementById('comment-form');
const list = document.getElementById('comments-list');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const name = document.getElementById('c-name').value;
    const text = document.getElementById('c-text').value;
    
    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.${now.getFullYear()}`;
    
    const item = document.createElement('div');
    item.className = 'comment-item';
    
    const header = document.createElement('div');
    header.className = 'comment-header';
    
    const nameSpan = document.createElement('span');
    nameSpan.textContent = name;
    
    const dateSpan = document.createElement('span');
    dateSpan.textContent = dateStr;
    
    header.append(nameSpan, dateSpan);
    
    const body = document.createElement('div');
    body.textContent = text;
    
    item.append(header, body);
    list.append(item);
    
    form.reset();
});