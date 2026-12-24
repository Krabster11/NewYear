
const wishes = [
    "Пусть этот год принесёт счастье, здоровье и удачу!",
    "Пусть в новом году всё будет так, как ты хочешь — и даже лучше!",
    "Здоровья, любви и финансового благополучия в новом году!",
    "Пусть каждый день нового года будет поводом для улыбки и радости!",
    "Желаю, чтобы Дед Мороз принёс всё, что ты загадал!",
    "Пусть удача идёт с тобой рука об руку весь год, а счастье не заканчивается!",
    "Верь в чудеса — и они обязательно произойдут!",
    "Пусть дом твой будет полон тепла, света и смеха, а сердце — покоя!",
    "Пусть новый год исполнит самые смелые мечты!",
    "Счастья, радости, вдохновения и волшебства в каждом дне!"
];

const wishText = document.getElementById('wishText');
const wishBtn = document.getElementById('wishBtn');
let lastIndex = -1;

function showRandomWish() {
    let index;
    
    do {
        index = Math.floor(Math.random() * wishes.length);
    } while (index === lastIndex && wishes.length > 1);
    lastIndex = index;

    
    wishText.classList.remove('fade-in');
    void wishText.offsetWidth; 
    wishText.textContent = wishes[index];
    wishText.classList.add('fade-in');
}

wishBtn.addEventListener('click', showRandomWish);


function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    snowflake.textContent = '❄';

    
    snowflake.style.left = Math.random() * 100 + 'vw';
    
    snowflake.style.fontSize = (Math.random() * 14 + 8) + 'px';
    
    snowflake.style.animationDuration = (Math.random() * 6 + 5) + 's';
    
    snowflake.style.opacity = Math.random() * 0.6 + 0.3;

    document.body.appendChild(snowflake);

    
    setTimeout(() => snowflake.remove(), 11000);
}


setInterval(createSnowflake, 80);


for (let i = 0; i < 60; i++) {
    setTimeout(createSnowflake, i * 30);
}


let lastSnowTime = 0;
const SNOW_INTERVAL = 40; 

document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastSnowTime < SNOW_INTERVAL) return;
    lastSnowTime = now;

    const snow = document.createElement('div');
    snow.classList.add('cursor-snow');
    snow.textContent = '❄';

    
    const offsetX = (Math.random() - 0.5) * 16;
    const offsetY = (Math.random() - 0.5) * 16;

    snow.style.left = (e.clientX + offsetX) + 'px';
    snow.style.top  = (e.clientY + offsetY) + 'px';
    snow.style.fontSize = (Math.random() * 10 + 8) + 'px';

    document.body.appendChild(snow);

    setTimeout(() => snow.remove(), 1000);
});
// ===== ТАЙМЕР ДО НОВОГО ГОДА =====
function getNewYearDate() {
    const now = new Date();
    const year = now.getFullYear();
    // Ближайший Новый год — 1 января следующего года
    return new Date(year + 1, 0, 1, 0, 0, 0);
}

function updateTimer() {
    const now = new Date();
    const newYear = getNewYearDate();
    let diff = newYear - now;

    if (diff <= 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff -= days * (1000 * 60 * 60 * 24);

    const hours = Math.floor(diff / (1000 * 60 * 60));
    diff -= hours * (1000 * 60 * 60);

    const minutes = Math.floor(diff / (1000 * 60));
    diff -= minutes * (1000 * 60);

    const seconds = Math.floor(diff / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

updateTimer();
setInterval(updateTimer, 1000);