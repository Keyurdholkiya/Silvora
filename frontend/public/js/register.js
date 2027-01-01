const toggleButton = document.getElementsByClassName('toggle-btn')[0];
const registerForm = document.getElementById('registerForm');
const passwordInput = document.getElementById('password');

toggleButton.addEventListener('click', () => {

  const svg = toggleButton.querySelector('svg');

  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';

  if (isPassword) {
    svg.innerHTML = `
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
        <line x1="1" y1="1" x2="23" y2="23"></line>
      `;
  } else {
    svg.innerHTML = `
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>
      `;
  }
});


registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData(registerForm)
  // const data = Object.fromEntries(formData);

  const sendData = await fetch("/register",{
    method:"post",
    body: new URLSearchParams(formData)
  })

  const response = await sendData.json()

  if (sendData.status === 401){
    const errorpass = document.getElementsByClassName("error-text")[0]
    errorpass.innerHTML = "User Already Exist"
    errorpass.style.color = "red"
  }else{

    window.location.href = "/"
  }


});