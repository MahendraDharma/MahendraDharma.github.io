(() => {
  const send = document.getElementById('send'), state = document.getElementById('state'), log = document.getElementById('log');
  if (!send) return;
  let times = 0;
  send.addEventListener('click', () => {
    times++;
    state.textContent = 'Picked'; state.classList.add('on'); send.textContent = 'Send the same update again';
    log.textContent = times === 1 ? 'Sent once. The lip tint is picked.' : `Sent ${times} times. The lip tint is still picked, and nothing else changed.`;
  });
})();
