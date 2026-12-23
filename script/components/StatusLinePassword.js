import { password, statusLinePassword } from "./Constants.js";

function LineStatePassword() {
  if (password.value.length >= 1) {
    statusLinePassword[0].style.backgroundColor = "red";
  } else {
    statusLinePassword[0].style.backgroundColor = "";
  }
  if (password.value.length >= 5) {
    statusLinePassword[1].style.backgroundColor = "red";
  } else {
    statusLinePassword[1].style.backgroundColor = "";
  }
  if (password.value.length >= 7) {
    statusLinePassword[2].style.backgroundColor = "yellow";
  } else {
    statusLinePassword[2].style.backgroundColor = "";
  }
  if (password.value.length >= 8) {
    statusLinePassword[3].style.backgroundColor = "#15ff00";
  } else {
    statusLinePassword[3].style.backgroundColor = "";
  }
  if (password.value.length >= 8) {
    statusLinePassword.forEach((lineElement, i) => {
      lineElement.style.backgroundColor = "#bff538";
    });
  }
}

export { LineStatePassword };
