import { checkedTerm, inputCheckBox } from "./components/constants.js";
const checkedToggle = () => {
  checkedTerm.classList.toggle("form__inputCheckbox-Image_Hide");
};
inputCheckBox.addEventListener("click", checkedToggle);
