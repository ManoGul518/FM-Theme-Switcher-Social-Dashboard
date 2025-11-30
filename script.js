const themeToggler = document.getElementById('toggle');

themeToggler.addEventListener('click', () => {

    document.querySelectorAll('*').forEach(el => el.classList.toggle('dark-mode'));
    
});