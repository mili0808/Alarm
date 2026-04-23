const clock = document.getElementById("clock");
const alarmTimeInput = document.getElementById("alarmTime");
const alarmsList = document.getElementById("alarms");
const alarmSound = document.getElementById("alarmSound");

let alarms = [];

function updateClock() {
  const now = new Date();
  const timeString = now.toLocaleTimeString('en-GB'); // 24-hour format
  clock.textContent = timeString;

  checkAlarms(timeString);
}

function setAlarm() {
  const alarmTime = alarmTimeInput.value;

  if (!alarmTime) {
    alert("Please select a time first!");
    return;
  }

  if (alarms.includes(alarmTime)) {
    alert("Alarm already set for this time.");
    return;
  }

  alarms.push(alarmTime);
  displayAlarms();
  alarmTimeInput.value = "";
}

function displayAlarms() {
  alarmsList.innerHTML = "";

  alarms.forEach((time, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${time}
      <button onclick="deleteAlarm(${index})">Delete</button>
    `;
    alarmsList.appendChild(li);
  });
}

function deleteAlarm(index) {
  alarms.splice(index, 1);
  displayAlarms();
}

function checkAlarms(currentTime) {
  alarms.forEach((time, index) => {
    if (time === currentTime.slice(0, 5)) {
      ringAlarm();
      alarms.splice(index, 1); // Remove after ringing
      displayAlarms();
    }
  });
}

function ringAlarm() {
  alarmSound.play();
  alert("⏰ Alarm ringing!");
}

// Update clock every second
setInterval(updateClock, 1000);

// Initialize
updateClock();
