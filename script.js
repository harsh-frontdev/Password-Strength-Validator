const regexPatterns = {
  length: /^.{8,}$/,
  uppercase: /[A-Z]/,
  number: /[0-9]/,
  special: /[@$!%*?&]/
};

const passwordInput = document.getElementById('password-input');
const toggleBtn = document.getElementById('toggle-btn');
const lengthEl = document.getElementById('length');
const uppercaseEl = document.getElementById('uppercase');
const numberEl = document.getElementById('number');
const specialEl = document.getElementById('special');

function checkValidation(element, pattern){
    const curValue = passwordInput.value;
    const isValid = pattern.test(curValue);
    
    if(isValid){
        element.classList.add('valid');
        element.classList.remove('invalid');
    } else{
        element.classList.add('invalid');
        element.classList.remove('valid');
    }
}

passwordInput.addEventListener('input', (e) => {
    checkValidation(lengthEl, regexPatterns.length);
    checkValidation(uppercaseEl, regexPatterns.uppercase);
    checkValidation(numberEl, regexPatterns.number);
    checkValidation(specialEl, regexPatterns.special);
});

toggleBtn.addEventListener('click', (e) => {
    if(passwordInput.type === 'password'){
        passwordInput.type = 'text';
        toggleBtn.textContent = 'Hide';
    } else {
        passwordInput.type = 'password';
        toggleBtn.textContent = 'Show';
    }
});