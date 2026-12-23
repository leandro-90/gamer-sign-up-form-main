import { form, submitButton } from "./Constants.js";
import { comparePasswords } from "./ComparePasswords.js";
import { LineStatePassword } from "./StatusLinePassword.js";

function formValidator() {
  form.addEventListener("input", (item) => {
    const formInput = item.target;
    const errorMessage = document.querySelector(
      `#errorMessage-${formInput.id}`,
    );
    const imageChecked = formInput.nextElementSibling;
    if (formInput.checkValidity()) {
      formInput.classList.remove("form__input_invalid");
      errorMessage.classList.remove("form__error");
      imageChecked.style.display = "block";
      if (formInput.classList.contains("form__input")) {
        errorMessage.textContent = "";
      }
    } else {
      formInput.classList.add("form__input_invalid");
      errorMessage.classList.add("form__error");
      errorMessage.textContent = formInput.validationMessage;
      errorMessage.style.fontSize = "0.8em";
      imageChecked.style.display = "none";
    }
    if (form.checkValidity()) {
      submitButton.disabled = false;
      submitButton.style.cursor = "pointer";
    } else {
      submitButton.disabled = true;
      submitButton.style.cursor = "not-allowed";
    }
    comparePasswords();
    LineStatePassword();
  });
}

export { formValidator };
