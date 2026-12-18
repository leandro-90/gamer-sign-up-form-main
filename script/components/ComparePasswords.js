import { password, confirmPassword, submitButton } from "./Constants.js";

function comparePasswords() {
  if (password.value !== confirmPassword.value) {
    password.classList.add("form__input_invalid");
    confirmPassword.classList.add("form__input_invalid");
    submitButton.disabled = true;
    submitButton.style.cursor = "not-allowed";
  } else {
    password.classList.remove("form__input_invalid");
    confirmPassword.classList.remove("form__input_invalid");
  }
}

export { comparePasswords };
