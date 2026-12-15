import { formItems } from "./Constants.js";

export function inputAddRequired() {
  formItems.forEach((item) => {
    if (item.classList.contains("form__input")) {
      item.setAttribute("required", "");
    }
    if (item.classList.contains("form__inputCheckbox")) {
      item.setAttribute("required", "");
    }
  });
}
