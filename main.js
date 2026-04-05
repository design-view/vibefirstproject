const generateBtn = document.getElementById('generate-btn');
const resultsDiv = document.getElementById('results');
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Theme toggle logic
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark') {
    body.classList.add('dark');
    themeToggle.textContent = 'Light Mode';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    let theme = 'light';
    if (body.classList.contains('dark')) {
        theme = 'dark';
        themeToggle.textContent = 'Light Mode';
    } else {
        themeToggle.textContent = 'Dark Mode';
    }
    localStorage.setItem('theme', theme);
});

// Lotto generation logic
generateBtn.addEventListener('click', () => {
    resultsDiv.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        const numbers = new Set();
        while (numbers.size < 6) {
            numbers.add(Math.floor(Math.random() * 45) + 1);
        }
        const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);
        const row = document.createElement('div');
        row.textContent = sortedNumbers.join(' ');
        resultsDiv.appendChild(row);
    }
});