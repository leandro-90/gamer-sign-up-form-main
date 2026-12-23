import {
  form,
  submitButton,
  statusLinePassword,
  password,
} from "./Constants.js";
import { comparePasswords } from "./ComparePasswords.js";

function formValidator() {
  form.addEventListener("input", (item) => {
    const formInput = item.target;
    const errorMessage = document.querySelector(
      `#errorMessage-${formInput.id}`,
    );
    if (formInput.checkValidity()) {
      formInput.classList.remove("form__input_invalid");
      errorMessage.classList.remove("form__error");
      if (formInput.classList.contains("form__input")) {
        errorMessage.textContent = "";
      }
    } else {
      formInput.classList.add("form__input_invalid");
      errorMessage.classList.add("form__error");
      errorMessage.textContent = formInput.validationMessage;
      errorMessage.style.fontSize = "0.8em";
    }
    if (form.checkValidity()) {
      submitButton.disabled = false;
      submitButton.style.cursor = "pointer";
    } else {
      submitButton.disabled = true;
      submitButton.style.cursor = "not-allowed";
    }
    comparePasswords();
    if (password.value.length >= 3) {
      statusLinePassword[0].style.backgroundColor = "red";
    } else {
      statusLinePassword[0].style.backgroundColor = "";
    }
    if (password.value.length >= 5) {
      statusLinePassword[1].style.backgroundColor = "orange";
    } else {
      statusLinePassword[1].style.backgroundColor = "";
    }
    if (password.value.length >= 7) {
      statusLinePassword[2].style.backgroundColor = "yellow";
    } else {
      statusLinePassword[2].style.backgroundColor = "";
    }
    if (password.value.length >= 8) {
      statusLinePassword[3].style.backgroundColor = "#15ff00";
    } else {
      statusLinePassword[3].style.backgroundColor = "";
    }
  });
}

export { formValidator };
