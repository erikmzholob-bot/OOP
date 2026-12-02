console.log('Hello From Console');

const btn = document.getElementById('actionBtn');
const statusText = document.getElementById('status');

if (btn && statusText) {
  btn.addEventListener('click', () => {
    statusText.textContent = 'JavaScript працює коректно! Час: ' + new Date().toLocaleTimeString('uk-UA');
  });
}
