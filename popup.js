document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('enableToggle');
  const minsInput = document.getElementById('minutes');
  const saveBtn = document.getElementById('saveBtn');
  const statusTxt = document.getElementById('status');

  // Load saved settings when you click the extension
  chrome.storage.local.get(['isEnabled', 'idleMinutes'], (data) => {
    if (data.isEnabled !== undefined) toggle.checked = data.isEnabled;
    if (data.idleMinutes !== undefined) minsInput.value = data.idleMinutes;
  });

  // Save settings when you click the button
  saveBtn.addEventListener('click', () => {
    const isEnabled = toggle.checked;
    const idleMinutes = parseInt(minsInput.value, 10) || 5;

    chrome.storage.local.set({ isEnabled, idleMinutes }, () => {
      statusTxt.style.display = 'block';
      setTimeout(() => { statusTxt.style.display = 'none'; }, 2000);
    });
  });
});