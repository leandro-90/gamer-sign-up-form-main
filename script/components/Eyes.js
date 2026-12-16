import { eyeContainer, inputs } from "./Constants.js";

const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmPassword");

function EyesToggle() {
  for (const elementEye of eyeContainer) {
    const elementChildrenEye = elementEye.children;
    const eyeClosed = elementChildrenEye[0];
    const eyeOpened = elementChildrenEye[1];
    // Evento no olho fechado.
    eyeClosed.addEventListener("click", () => {
      eyeClosed.classList.toggle("form__icon-EyePasswordHide");
      eyeOpened.classList.toggle("form__icon-EyePasswordHide");
      // console.log(password);
      if (password) {
        password.type = "text";
      }
      if (confirmPassword) {
        confirmPassword.type = "text";
      }
    });
    // Evento no olho aberto.
    eyeOpened.addEventListener("click", () => {
      eyeOpened.classList.toggle("form__icon-EyePasswordHide");
      eyeClosed.classList.toggle("form__icon-EyePasswordHide");
      if (password) {
        password.type = "password";
      }
      if (confirmPassword) {
        confirmPassword.type = "password";
      }
    });
  }
}

export { EyesToggle };
