
  const passwordInput = document.getElementById('password');
  const toggleBtn = document.getElementById('toggle-password');

  toggleBtn.addEventListener('click', () => {
    const isVisible = passwordInput.type === 'text';
    passwordInput.type = isVisible ? 'password' : 'text';
    toggleBtn.textContent = isVisible ? 'Show' : 'Hide';

    // Just for fun: toggle a class for future CSS styling
    passwordInput.classList.toggle('visible');
  });
