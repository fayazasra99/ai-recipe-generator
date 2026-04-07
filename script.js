const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');
const authModal = document.getElementById('authModal');
const openAuth = document.getElementById('openAuth');
const closeAuth = document.getElementById('closeAuth');
const tabButtons = document.querySelectorAll('.tab');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

menuToggle.addEventListener('click', () => {
  sidebar.classList.toggle('open');
});

openAuth.addEventListener('click', () => {
  authModal.hidden = false;
});

closeAuth.addEventListener('click', () => {
  authModal.hidden = true;
});

authModal.addEventListener('click', (event) => {
  if (event.target === authModal) {
    authModal.hidden = true;
  }
});

tabButtons.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabButtons.forEach((item) => item.classList.remove('active'));
    tab.classList.add('active');

    if (tab.dataset.tab === 'login') {
      loginForm.classList.add('active');
      signupForm.classList.remove('active');
    } else {
      signupForm.classList.add('active');
      loginForm.classList.remove('active');
    }
  });
});
