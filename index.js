document.querySelector('#ageForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const name = document.querySelector('#name').value;
    const birthdate = new Date(document.querySelector('#birthdate').value);
    
    const today = new Date();
    let age = today.getFullYear() - birthdate.getFullYear();
    
    document.querySelector('#outputName').textContent = name + ", you are";
    document.querySelector('#outputAge').textContent = age + " years old";
    document.querySelector('#result').classList.add('show');
});