import { formItems } from "./constants.js";

export function inputAddRequired() {
  formItems.forEach((item) => {
    if (item.classList.contains("form__input")) {
      item.setAttribute("required", "");
    }
  });
}
