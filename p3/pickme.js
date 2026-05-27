const form = document.getElementById('user-form');
const resultPanel = document.getElementById('result-panel');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    document.getElementById('res-fname').textContent = document.getElementById('fname').value;
    document.getElementById('res-lname').textContent = document.getElementById('lname').value;
    document.getElementById('res-bday').textContent = document.getElementById('bday').value;
    document.getElementById('res-gender').textContent = document.querySelector('input[name="gender"]:checked').value;
    document.getElementById('res-country').textContent = document.getElementById('country').value;
    document.getElementById('res-city').textContent = document.getElementById('city').value;
    
    const checkedSkills = [];
    document.querySelectorAll('input[name="skills"]:checked').forEach(cb => {
        checkedSkills.push(cb.value);
    });
    
    document.getElementById('res-skills').textContent = checkedSkills.length > 0 ? checkedSkills.join(', ') : 'None';
    
    resultPanel.style.display = 'block';
});