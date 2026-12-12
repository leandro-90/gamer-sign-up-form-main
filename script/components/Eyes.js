import { eyeContainer } from "./constants.js";

function EyesToggle() {
  for (const elementEye of eyeContainer) {
    const elementChildrenEye = elementEye.children;
    const eyeClosed = elementChildrenEye[0];
    const eyeOpened = elementChildrenEye[1];
    // Evento no olho fechado.
    eyeClosed.addEventListener("click", () => {
      eyeClosed.classList.toggle("form__icon-EyePasswordHide");
      eyeOpened.classList.toggle("form__icon-EyePasswordHide");
    });
    // Evento no olho aberto.
    eyeOpened.addEventListener("click", () => {
      eyeOpened.classList.toggle("form__icon-EyePasswordHide");
      eyeClosed.classList.toggle("form__icon-EyePasswordHide");
    });
  }
}

export { EyesToggle };
