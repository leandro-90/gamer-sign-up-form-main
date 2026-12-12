import { form, submitButton } from "./Constants.js";

function inputValidator() {
  form.addEventListener("input", (item) => {
    const formInput = item.target;
    const errorMessage = document.querySelector(
      `#errorMessage-${formInput.id}`,
    );
    if (formInput.checkValidity()) {
      formInput.classList.remove("form__formInput_invalid");
      errorMessage.classList.remove("form__error");
      if (formInput.classList.contains("form__input")) {
        errorMessage.textContent = "";
      }
    } else {
      formInput.classList.add("form__input_invalid");
      errorMessage.classList.add("form__error");
      errorMessage.textContent = formInput.validationMessage;
    }
  });
}

export { inputValidator };
