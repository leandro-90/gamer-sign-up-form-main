import {
  checkedTerm,
  inputCheckBox,
  eyeContainer,
} from "./components/constants.js";

const checkedToggle = () => {
  checkedTerm.classList.toggle("form__inputCheckbox-Image_Hide");
};

inputCheckBox.addEventListener("click", checkedToggle);

for (const elementEye of eyeContainer) {
  const elementChildrenEye = elementEye.children;
  const eyeClosed = elementChildrenEye[0];
  const eyeOpened = elementChildrenEye[1];
  eyeClosed.addEventListener("click", () => {
    eyeClosed.classList.toggle("form__icon-EyePasswordHide");
    eyeOpened.classList.toggle("form__icon-EyePasswordHide");
  });

  eyeOpened.addEventListener("click", () => {
    eyeOpened.classList.toggle("form__icon-EyePasswordHide");
    eyeClosed.classList.toggle("form__icon-EyePasswordHide");
  });
}
