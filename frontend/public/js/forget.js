const togelBtn = document.getElementsByClassName("toggle-btn")

const forgetForm = document.getElementById("passwordForgetForm")

const getPasswordsBox = document.getElementsByClassName("box")

const message = document.getElementsByClassName("error-text")

const conformBox = document.getElementById("confirmPassword")

const passwordBox = document.getElementById("password")

const emailBox = document.getElementById("email")


let valueChange = false

emailBox.addEventListener("input", () => {
  message[0].textContent = "";
})
conformBox.addEventListener('input', () => {
  if (passwordBox.value === conformBox.value) {
    message[2].textContent = 'Match password';
    message[2].style.color = "green"
    valueChange = true
  }
});

forgetForm.addEventListener("submit", async (e) => {
  e.preventDefault()

  if (!valueChange) {
    const formData = new FormData(forgetForm)
    // const objectData = Object.fromEntries(formData)
    const sendData = await fetch("/forget", {
      method: "post",
      body: new URLSearchParams(formData)
    })

    if (sendData.status === 200) {

      message[0].innerHTML = "User Found Change Password"
      message[0].style.color = "green"

      const getinputBox = document.getElementsByClassName("unlock")
      for (const element of getinputBox) {
        element.classList.remove("locked")
      }
      for (const box of getPasswordsBox) {
        box.required = true;
      }
      if (passwordBox.value !== conformBox.value) {
        message[2].textContent = 'Passwords do not match!';
        conformBox.focus();
        return;
      }


      for (const btn of togelBtn) {
        btn.addEventListener("click", () => {
          const getattribut = btn.getAttribute("data-target")
          const input = document.getElementById(getattribut)
          const svg = btn.children[0]

          if (input.type === "password") {
            input.type = "text"
            svg.innerHTML = `
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
        <line x1="1" y1="1" x2="23" y2="23"></line>
      `;
          } else {
            input.type = "password"
            svg.innerHTML = `
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>
      `;
          }
        })

      }
      message[2].textContent = '';
      const btn2 = document.getElementsByClassName("submit-btn")[0]
      btn2.textContent = "CHANGE PASSOWRD"

    } else {

      message[0].innerHTML = "User not found are you <a href='/register'> Register ? <a>"
    }
  }else{

    forgetForm.classList.add("locked")
    const formData2 = new FormData(forgetForm)
    const sendData2 = await fetch("/forget/password-update", {
      method: "post",
      body: new URLSearchParams(formData2)
    })

    if (sendData2.status === 201){
      const updated = document.getElementsByClassName("alt-link")[0]
      updated.innerHTML = "<p>Password Updated Successfully Redirect you....</p>"
      updated.style.color = "green"
      setTimeout(()=>{

        window.location.href = "/"

      },2000)
    }

  
  }
})

