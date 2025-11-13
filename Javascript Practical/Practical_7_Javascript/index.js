const redLight = document.getElementById('red-light');
const yellowLight = document.getElementById('yellow-light');
const greenLight = document.getElementById('green-light');

const stopBtn = document.querySelector('#stop-btn');
const waitBtn = document.querySelector('#wait-btn');
const goBtn = document.querySelector('#go-btn');

const message = document.getElementById('message');

function resetLights() {
  [redLight, yellowLight, greenLight].forEach(light => light.classList.remove('active'));
}

stopBtn.addEventListener('click', () => {
  resetLights();
  redLight.classList.add('active');
  message.textContent = "STOP! The red light is ON.";
});

waitBtn.addEventListener('click', () => {
  resetLights();
  yellowLight.classList.add('active');
  message.textContent = "WAIT! The yellow light is ON.";
});

goBtn.addEventListener('click', () => {
  resetLights();
  greenLight.classList.add('active');
  message.textContent = "GO! The green light is ON.";
});
