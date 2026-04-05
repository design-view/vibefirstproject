const generateBtn = document.getElementById('generate-btn');
const resultsDiv = document.getElementById('results');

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