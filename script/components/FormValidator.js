import { formItems, submitButton } from "./Constants.js";

function inputValidator() {
  formItems.forEach((item) => {
    if (item.classList.value === "form__input") {
      item.addEventListener("input", () => {
        if (item.checkValidity()) {
          item.classList.remove("form__input_invalid");
          item.classList.remove("form__errorMessage-Validation");
        } else {
          item.classList.add("form__input_invalid");
        }
        if (item.value === "") {
          item.classList.remove("form__input_invalid");
          item.classList.remove("form__errorMessage-Validation");
        }
      });
    }
    if (item.classList.value === "form__errorMessage") {
      console.log(item);
      if (item.value === "") {
        item.classList.remove("form__errorMessage");
      }
    }
  });
}

export { inputValidator };
