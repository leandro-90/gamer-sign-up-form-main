import { password, statusLinePassword, textHintPassword } from "./Constants.js";

function LineStatePassword() {
  if (password.value.length >= 1) {
    statusLinePassword[0].style.backgroundColor = "red";
    textHintPassword.textContent = "very weak".toUpperCase();
    textHintPassword.style.color = "red";
  } else {
    statusLinePassword[0].style.backgroundColor = "";
  }
  if (password.value.length >= 5) {
    statusLinePassword[1].style.backgroundColor = "orange";
    textHintPassword.textContent = "weak".toUpperCase();
    textHintPassword.style.color = "orange";
  } else {
    statusLinePassword[1].style.backgroundColor = "";
  }
  if (password.value.length >= 7) {
    statusLinePassword[2].style.backgroundColor = "orange";
    textHintPassword.textContent = "good".toUpperCase();
    textHintPassword.style.color = "yellow";
  } else {
    statusLinePassword[2].style.backgroundColor = "";
  }
  if (password.value.length >= 8) {
    statusLinePassword[3].style.backgroundColor = "green";
    textHintPassword.textContent = "strong".toUpperCase();
    textHintPassword.style.color = "#15ff00";
  } else {
    statusLinePassword[3].style.backgroundColor = "";
  }
  if (password.value.length >= 8) {
    statusLinePassword.forEach((lineElement, i) => {
      lineElement.style.backgroundColor = "#bff538";
    });
  }
  if (password.value === "") {
    textHintPassword.textContent = "";
  }
}

export { LineStatePassword };
