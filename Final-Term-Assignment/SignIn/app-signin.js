// app-signin.js
const signInForm = document.getElementById('signinForm');
const siMsg = document.getElementById('si-msg');

signInForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  siMsg.textContent = ''; siMsg.className = 'text-sm text-center';

  const email = document.getElementById('si-email').value.trim().toLowerCase();
  const password = document.getElementById('si-password').value;

  const users = JSON.parse(localStorage.getItem('shopverse_users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);
  if(!user){
    siMsg.textContent = 'Invalid credentials. Please check email/password or sign up.'; siMsg.classList.add('text-orange-300'); return;
  }

  // store current user
  localStorage.setItem('shopverse_current', JSON.stringify(user));
  siMsg.textContent = 'Signed in — redirecting to store...'; siMsg.classList.add('text-teal-200');
  setTimeout(()=> window.location.href = '../Store/index.html', 800);
});
