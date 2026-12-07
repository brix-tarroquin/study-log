const button = document.querySelector('#toggle-solved');
const solvedSection = document.querySelector('.solved');

button.addEventListener('click', () => {
    const isHidden = solvedSection.classList.toggle('hidden');
    if (isHidden) {
        button.textContent = 'Show Solved';
    } else {
        button.textContent = 'Hide Solved';
    }
});

