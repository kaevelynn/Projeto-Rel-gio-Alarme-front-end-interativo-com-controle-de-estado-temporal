const horas = document.getElementById('horas')
const minutos = document.getElementById('minutos')
const segundos = document.getElementById('segundos')
const btn = document.getElementById('startTimer')
const inputMin = document.getElementById('minutosTimer')
const timerStatus = document.getElementById('timerStatus')
const cancelBtn = document.getElementById('cancelarTimer') 
const timerDisplay = document.getElementById('timerDisplay');
const blinkDot = document.getElementById('blinkDot');
const alarmSound = new Audio('assets/audio/alarm.mp3.mp3');

let timerEnd = null;

const mensagensFim = [
    "Seu Tempo Acabou! comece denovo :)",
    "Hello World",
    "Obrigado por Me usar",
    "Missão cumprida!?",
    "FIM",
    "Intervalo liberado"
];

const relogio = setInterval(function () {
    const now = new Date();

    let hr = now.getHours();
    let min = now.getMinutes();
    let s = now.getSeconds();

    horas.textContent = hr < 10 ? "0"+hr : hr;
    minutos.textContent = min < 10 ? "0"+min : min;
    segundos.textContent = s < 10 ? "0"+s : s;

    if (timerEnd) {
        const diff = timerEnd - Date.now();

        if (diff <= 0) {
            const msg = mensagensFim[Math.floor(Math.random() * mensagensFim.length)];

            timerDisplay.textContent = msg;
            blinkDot.style.display = "none";
            cancelBtn.style.display = "none";

            alarmSound.currentTime = 0;
            alarmSound.play();

            timerEnd = null;

        } else {
            const totalSec = Math.floor(diff / 1000);
            const m = Math.floor(totalSec / 60);
            const ss = totalSec % 60;
            const mmTxt = m < 10 ? "0"+m : m;
            const ssTxt = ss < 10 ? "0"+ss : ss;

            timerDisplay.textContent = mmTxt + ":" + ssTxt;
        }
    }
}, 1000);


btn.onclick = () => {

    const mins = Number(inputMin.value);

    if (!mins || mins <= 0) {
        timerStatus.textContent = "Valor Inválido!";

        setTimeout(() => timerStatus.textContent = "", 3500);
        return;
    }

    timerEnd = Date.now() + mins * 60 * 1000;
    cancelBtn.style.display = "inline-block";
    blinkDot.style.display = "block";

    alarmSound.pause();
    alarmSound.currentTime = 0;
}

cancelBtn.onclick = () => {
    timerEnd = null;
    cancelBtn.style.display = "none";
    blinkDot.style.display = "none";
    timerDisplay.textContent = "";
}
