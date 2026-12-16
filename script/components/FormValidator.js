import { form, submitButton, password, confirmPassword } from "./Constants.js";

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
    }
    if (form.checkValidity()) {
      submitButton.disabled = false;
      submitButton.style.cursor = "pointer";
      if (password.value !== confirmPassword.value) {
        password.classList.add("form__input_invalid");
        confirmPassword.classList.add("form__input_invalid");
        submitButton.disabled = true;
        submitButton.style.cursor = "not-allowed";
        errorMessage.textContent = formInput.setCustomValidity("As senhas não conincidem!");
      } else {
        password.classList.remove("form__input_invalid");
        confirmPassword.classList.remove("form__input_invalid");
        submitButton.disabled = false;
        errorMessage.textContent = "";
      }
    } else {
      submitButton.disabled = true;
      submitButton.style.cursor = "not-allowed";
    }
  });
}

export { formValidator };
