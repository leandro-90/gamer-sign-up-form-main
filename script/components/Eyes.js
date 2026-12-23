import { eyeContainer } from "./Constants.js";

function EyesToggle() {
  for (const elementEye of eyeContainer) {
    const elementChildrenEye = elementEye.children;
    const eyeClosed = elementChildrenEye[0];
    const eyeOpened = elementChildrenEye[1];
    const password =
    elementChildrenEye[0].parentElement.parentElement.firstElementChild;
    // Evento no olho fechado.
    eyeClosed.addEventListener("click", () => {
      eyeClosed.classList.toggle("form__icon-EyePasswordHide");
      eyeOpened.classList.toggle("form__icon-EyePasswordHide");
      if (password) {
        password.type = "text";
      }
    });
    // Evento no olho aberto.
    eyeOpened.addEventListener("click", () => {
      eyeOpened.classList.toggle("form__icon-EyePasswordHide");
      eyeClosed.classList.toggle("form__icon-EyePasswordHide");
      if (password) {
        password.type = "password";
      }
    });
  }
}

export { EyesToggle };
