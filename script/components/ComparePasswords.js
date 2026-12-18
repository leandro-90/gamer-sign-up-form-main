import { password, confirmPassword, submitButton } from "./Constants.js";

function comparePasswords() {
  if (password.value !== confirmPassword.value) {
    password.classList.add("form__input_invalid");
    confirmPassword.classList.add("form__input_invalid");
    submitButton.disabled = true;
    submitButton.style.cursor = "not-allowed";
    const errorMessageComparePasswords = document.querySelector(
      `#errorMessage-${confirmPassword.id}`,
    );
    console.log(errorMessageComparePasswords);
    errorMessageComparePasswords.textContent = "As senhas não conincidem!";
    errorMessageComparePasswords.style.color = "red";
  } else {
    password.classList.remove("form__input_invalid");
    confirmPassword.classList.remove("form__input_invalid");
  }
}

export { comparePasswords };
