const generatorBtn = document.getElementById('generatorBtn');
const lottoContainer = document.getElementById('lotto-container');

generatorBtn.addEventListener('click', () => {
    lottoContainer.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        const lottoNumbers = generateLottoNumbers();
        const lottoSetElement = document.createElement('lotto-set');
        lottoSetElement.setAttribute('numbers', JSON.stringify(lottoNumbers));
        lottoContainer.appendChild(lottoSetElement);
    }
});

function generateLottoNumbers() {
    const numbers = new Set();
    while (numbers.size < 6) {
        numbers.add(Math.floor(Math.random() * 45) + 1);
    }
    return Array.from(numbers).sort((a, b) => a - b);
}

class LottoSet extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        const numbers = JSON.parse(this.getAttribute('numbers') || '[]');
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    padding: 0.5rem;
                }
                .lotto-number {
                    display: inline-flex;
                    justify-content: center;
                    align-items: center;
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    color: white;
                    font-weight: bold;
                    margin: 0 5px;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
                    animation: bounce 1s ease;
                }
                @keyframes bounce {
                    0%, 20%, 50%, 80%, 100% {
                        transform: translateY(0);
                    }
                    40% {
                        transform: translateY(-30px);
                    }
                    60% {
                        transform: translateY(-15px);
                    }
                }
            </style>
            ${numbers.map((number, index) => `<div class="lotto-number" style="background-color: ${this.getColorForNumber(number)}; animation-delay: ${index * 0.1}s">${number}</div>`).join('')}
        `;
    }

    getColorForNumber(number) {
        if (number <= 10) return '#fbc400'; // Yellow
        if (number <= 20) return '#69c8f2'; // Blue
        if (number <= 30) return '#ff7272'; // Red
        if (number <= 40) return '#aaa';    // Gray
        return '#b0d840';      // Green
    }
}

customElements.define('lotto-set', LottoSet);