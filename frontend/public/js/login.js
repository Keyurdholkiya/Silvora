const togglePasswordBtn = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');
const eyeIcon = document.getElementById('eyeIcon');
const loginForm = document.getElementById('loginForm');

// Show / Hide Password Toggle
togglePasswordBtn.addEventListener('click', () => {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';

  if (isPassword) {
    eyeIcon.innerHTML = `
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
      <line x1="1" y1="1" x2="23" y2="23"></line>
    `;
  } else {
    eyeIcon.innerHTML = `
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    `;
  }
});

// Form Submit Handling
loginForm.addEventListener('submit', async(e) => {
  e.preventDefault();
  const loginData = new FormData(loginForm)

  // const objectData = Object.fromEntries(loginData)
  // console.log(objectData)

  const dataSend = await fetch("/login" , {
    method:"post",
    body:new URLSearchParams(loginData)
  })

  // const jsonData = await dataSend.json()
  

  if (dataSend.status === 400){
    window.location.href = "/register"
  }else if(dataSend.status === 401){
    const message = document.getElementsByClassName("error-text")[0]
    message.innerHTML = "Password incorrect"
    message.style.color = "red"
  }else{
    window.location.href = "/"
  }

});