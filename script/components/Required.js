import { formItems } from "./Constants.js";

export function inputAddRequired() {
  formItems.forEach((input) => {
    input.setAttribute("required", "");
  });
}
