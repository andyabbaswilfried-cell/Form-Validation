const emailInput = document.getElementById('email');
const emailError = document.getElementById('emailError');


const usernameInput = document.getElementById('username');
const usernameError = document.getElementById('usernameError');

const passwordInput = document.getElementById('pword');
const passwordError= document.getElementById('passwordError');

const confirmInput = document.getElementById('confirm_pword');
const confirmError = document.getElementById('confirmError');

const form = document.querySelector('form');

const congratulationMsg = document.querySelector("h2")
function equalPassword(){
    if (confirmInput.value === passwordInput.value && confirmInput.value.length>7){
        confirmError.textContent="";
        confirmInput.style.borderColor="#22C55E";
         confirmInput.setAttribute("aria-invalid", "false");
        return true
    }else{
        confirmError.textContent="password must be the same ";
        confirmError.style.color=   "#DC3545";
        confirmInput.style.borderColor="#E5A3A8";
         confirmInput.setAttribute("aria-invalid", "true");
        return false
    }
}
function goodUsername(){
      const username = usernameInput.value.trim()
    if (usernameInput.validity.valid && username.length >2){
        usernameError.textContent="";
        usernameInput.style.borderColor="#22C55E";
         usernameInput.setAttribute("aria-invalid", "false");
        return true
    }else{
        usernameError.textContent="username must contain at least 3 characters";
        usernameError.style.color=   "#DC3545";
        usernameInput.style.borderColor="#E5A3A8";
         usernameInput.setAttribute("aria-invalid", "true");
          return false

    }
}
function goodEmail(){
     if (emailInput.validity.valid){
        emailError.textContent="";
        emailInput.style.borderColor="#22C55E";
         emailInput.setAttribute("aria-invalid", "false");
        return true
    }else{
        emailError.textContent="email must contain an @";
        emailError.style.color=   "#DC3545";
        emailInput.style.borderColor="#E5A3A8";
        emailInput.setAttribute("aria-invalid", "true");
           return false
    }
}
function goodPassword(){
      if (passwordInput.validity.valid){
        passwordError.textContent="";
        passwordInput.style.borderColor="#22C55E";
         passwordInput.setAttribute("aria-invalid", "false");
        return true
    }else{
        passwordError.textContent="password must contain at least 8 characters";
        passwordError.style.color=   "#DC3545";
        passwordInput.style.borderColor="#E5A3A8";
         passwordInput.setAttribute("aria-invalid", "true");
           return false
          
    }
}
emailInput.addEventListener("input",()=>{
    
   goodEmail()
})


usernameInput.addEventListener("input",()=>{
  goodUsername()
})

passwordInput.addEventListener("input",()=>{   
    equalPassword()
    goodPassword()
})

confirmInput.addEventListener("input",()=>{   
equalPassword()
})

form.addEventListener("submit",function(event){
    event.preventDefault()
    const emailCheck= goodEmail()
    const usernameCheck = goodUsername()
    const passwordCheck = goodPassword()
    const bothPasswordCheck = equalPassword()

     if (emailCheck && usernameCheck && passwordCheck && bothPasswordCheck){
            congratulationMsg.textContent="Tout est en règle bien joué"
            congratulationMsg.style.color="green"
     }
     else{
       
         congratulationMsg.textContent="sorry tout n'est pas règle"
            congratulationMsg.style.color="red"
     }

})

form.addEventListener("input", function() {
    congratulationMsg.textContent = "";
});