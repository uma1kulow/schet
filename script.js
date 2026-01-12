class Counter {
    constructor() {
        this.count = 0;
        this.counterElement = document.getElementById('counter');
        this.decreaseBtn = document.getElementById('decrease');
        this.resetBtn = document.getElementById('reset');
        this.increaseBtn = document.getElementById('increase');
        
        this.init();
    }
    
    init() {
        this.decreaseBtn.addEventListener('click', () => this.decrease());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.increaseBtn.addEventListener('click', () => this.increase());
        
        // Загружаем сохраненное значение
        this.loadCounter();
        this.updateDisplay();
    }
    
    increase() {
        this.count++;
        this.updateDisplay();
        this.saveCounter();
        this.animateCounter();
    }
    
    decrease() {
        this.count--;
        this.updateDisplay();
        this.saveCounter();
        this.animateCounter();
    }
    
    reset() {
        this.count = 0;
        this.updateDisplay();
        this.saveCounter();
        this.animateCounter();
    }
    
    updateDisplay() {
        this.counterElement.textContent = this.count;
        
        // Меняем цвет в зависимости от значения
        if (this.count > 0) {
            this.counterElement.style.color = '#00b894';
        } else if (this.count < 0) {
            this.counterElement.style.color = '#ff6b6b';
        } else {
            this.counterElement.style.color = '#667eea';
        }
    }
    
    animateCounter() {
        this.counterElement.classList.remove('counter-animate');
        setTimeout(() => {
            this.counterElement.classList.add('counter-animate');
        }, 10);
    }
    
    saveCounter() {
        localStorage.setItem('counterValue', this.count.toString());
    }
    
    loadCounter() {
        const saved = localStorage.getItem('counterValue');
        if (saved !== null) {
            this.count = parseInt(saved, 10);
        }
    }
}

// Инициализация счетчика при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new Counter();
});

// Добавляем поддержку клавиатуры
document.addEventListener('keydown', (e) => {
    switch(e.key) {
        case 'ArrowUp':
        case '+':
            document.getElementById('increase').click();
            break;
        case 'ArrowDown':
        case '-':
            document.getElementById('decrease').click();
            break;
        case 'r':
        case 'R':
            document.getElementById('reset').click();
            break;
    }
});