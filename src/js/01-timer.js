
import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.min.css';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import '../css/styles.css';

const dateInput = document.querySelector('#datetime-picker');
const startButton = document.querySelector('[data-start]');

const daysValue = document.querySelector('[data-days]');
const hoursValue = document.querySelector('[data-hours]');
const minutesValue = document.querySelector('[data-minutes]');
const secondsValue = document.querySelector('[data-seconds]');

console.log('Timer JS çalışıyor');
console.log('Date input:', dateInput);

if (!dateInput || !startButton) {
  console.error('HTML elemanları bulunamadı!');
} else {
  let selectedDate = null;
  let timerId = null;

  const options = {
    enableTime: true,
    time_24hr: true,
    defaultDate: new Date(),
    minuteIncrement: 1,

    onClose(selectedDates) {
      if (selectedDates.length === 0) return;

      selectedDate = selectedDates[0];

      if (selectedDate.getTime() <= Date.now()) {
        startButton.disabled = true;
        iziToast.error({
          title: 'Error',
          message: 'Please choose a date in the future.',
        });
      } else {
        startButton.disabled = false;
      }
    },
  };

  flatpickr(dateInput, options);

  function addLeadingZero(value) {
    return String(value).padStart(2, '0');
  }

  function convertMs(ms) {
    return {
      days: Math.floor(ms / 86400000),
      hours: Math.floor((ms % 86400000) / 3600000),
      minutes: Math.floor((ms % 3600000) / 60000),
      seconds: Math.floor((ms % 60000) / 1000),
    };
  }

  function updateTimer() {
    const remainingTime = selectedDate.getTime() - Date.now();

    if (remainingTime <= 0) {
      clearInterval(timerId);
      timerId = null;
      dateInput.disabled = false;
      daysValue.textContent = '00';
      hoursValue.textContent = '00';
      minutesValue.textContent = '00';
      secondsValue.textContent = '00';
      return;
    }

    const { days, hours, minutes, seconds } = convertMs(remainingTime);

    daysValue.textContent = addLeadingZero(days);
    hoursValue.textContent = addLeadingZero(hours);
    minutesValue.textContent = addLeadingZero(minutes);
    secondsValue.textContent = addLeadingZero(seconds);
  }

  startButton.addEventListener('click', () => {
    if (!selectedDate || selectedDate.getTime() <= Date.now()) return;

    startButton.disabled = true;
    dateInput.disabled = true;

    updateTimer();
    timerId = setInterval(updateTimer, 1000);
  });
}
