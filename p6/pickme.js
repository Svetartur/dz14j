const form = document.getElementById('feedback-form');
const panel = document.getElementById('feedbacks-panel');
const container = document.getElementById('feedbacks-container');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const user = document.getElementById('fb-user').value;
    const gender = document.querySelector('input[name="fb-gender"]:checked').value;
    const type = document.getElementById('fb-type').value;
    const text = document.getElementById('fb-text').value;
    
    const item = document.createElement('div');
    item.className = 'feedback-item';
    
    
    const meta = document.createElement('div');
    meta.className = 'fb-meta';
    meta.textContent = `${user} (${gender}) — [${type}]:`;
    
    const body = document.createElement('div');
    body.textContent = text;
    
    item.append(meta, body);
    container.append(item);
    
    panel.style.display = 'block';
    form.reset();
});