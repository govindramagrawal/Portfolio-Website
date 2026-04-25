
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;

function applyTheme(dark) {
  if (dark) {
    body.classList.add('dark');
    if (themeBtn) themeBtn.textContent = '○';
  } else {
    body.classList.remove('dark');
    if (themeBtn) themeBtn.textContent = '☀';
  }
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const isDark = body.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeBtn.textContent = isDark ? '○' : '☀';
  });
}

const savedTheme = localStorage.getItem('theme');
applyTheme(savedTheme === 'dark');


const form = document.getElementById("contact-form");

if (form) {

  window.addEventListener("DOMContentLoaded", () => {
    const allData = JSON.parse(localStorage.getItem("contactData")) || [];

    if (allData.length > 0) {
      const last = allData[allData.length - 1];

      form.name.value = last.name || "";
      form.email.value = last.email || "";
      form.subject.value = last.subject || "";
      form.message.value = last.message || "";
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const newEntry = {
      id: Date.now(),
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      subject: form.subject.value.trim(),
      message: form.message.value.trim(),
      time: new Date().toLocaleString()
    };

    const existingData = JSON.parse(localStorage.getItem("contactData")) || [];
    existingData.push(newEntry);

    localStorage.setItem("contactData", JSON.stringify(existingData));

    console.log("Saved:", newEntry);

    form.reset();
  });

}