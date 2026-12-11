import { formItems, submitButton } from "./Constants.js";

function inputValidator() {
  formItems.forEach((item) => {
    const errorMessage = document.querySelector(`#errorMessage-${item.id}`);
    if (item.classList.contains("form__input")) {
      const input = item;
      input.addEventListener("input", () => {
        if (input.checkValidity()) {
          input.classList.remove("form__input_invalid");
          errorMessage.classList.remove("form__error");
          errorMessage.textContent = "";
        } else {
          input.classList.add("form__input_invalid");
          errorMessage.classList.add("form__error");
          errorMessage.textContent = input.validationMessage;
        }
        if (input.value === "") {
          input.classList.add("form__input_invalid");
          errorMessage.classList.add("form__error");
        }
      });
    }
    if (item.classList.contains("form__error")) {
      const errorMessage = item;
      errorMessage.classList.remove("form__error");
    }
    if (item.classList.contains("form__inputCheckbox")) {
      const inputTerm = item;
      inputTerm.addEventListener("click", () => {
        if (inputTerm.checked) {
          inputTerm.setAttribute("checked", "");
        } else {
          inputTerm.removeAttribute("checked", "");
        }
      });
    }
  });
}

export { inputValidator };
