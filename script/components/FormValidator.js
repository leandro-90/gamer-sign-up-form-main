import {
  assignment,
  form,
  readyNumber,
  readyState,
  submitButton,
} from "./Constants.js";
import { comparePasswords } from "./ComparePasswords.js";
import { LineStatePassword } from "./StatusLinePassword.js";

function formValidator() {
  let arrayNumbers = [false, false, false, false, false];
  function countTrue() {
    const countTrue = arrayNumbers.filter((item) => item === true).length;
    readyNumber.textContent = countTrue;
    if (countTrue > 0) {
      readyState.parentElement.style.opacity = "100%";
    } else {
      readyState.parentElement.style.opacity = "";
    }
    return countTrue;
  }
  readyNumber.textContent = 0;
  form.addEventListener("input", (item) => {
    const formInput = item.target;
    const errorMessage = document.querySelector(
      `#errorMessage-${formInput.id}`,
    );
    const imageChecked = formInput.nextElementSibling;
    if (formInput.checkValidity()) {
      formInput.classList.remove("form__input_invalid");
      errorMessage.classList.remove("form__error");
      imageChecked.style.display = "block";
      if (formInput.id === "userName") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "ok".toUpperCase();
        pedingUserName.style.color = "";
        assignment.textContent = formInput.value;
        assignment.style.color = "#15ff00";
        arrayNumbers[0] = true;
        countTrue();
        const itemPeding = document.querySelector(`#${formInput.id}-peding`);
        itemPeding.style.color = "green";
        const linePeding = itemPeding.firstElementChild.nextElementSibling;
        linePeding.style.backgroundColor = "green";
      }
      if (formInput.id === "email") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "ok".toUpperCase();
        pedingUserName.style.color = "";
        arrayNumbers[1] = true;
        countTrue();
        readyState.parentElement.style.opacity = "100%";
        const itemPeding = document.querySelector(`#${formInput.id}-peding`);
        itemPeding.style.color = "green";
        const linePeding = itemPeding.firstElementChild.nextElementSibling;
        linePeding.style.backgroundColor = "green";
      }
      if (formInput.id === "password") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "ok".toUpperCase();
        pedingUserName.style.color = "";
        arrayNumbers[2] = true;
        countTrue();
        readyState.parentElement.style.opacity = "100%";
        const itemPeding = document.querySelector(`#${formInput.id}-peding`);
        itemPeding.style.color = "green";
        const linePeding = itemPeding.firstElementChild.nextElementSibling;
        linePeding.style.backgroundColor = "green";
      }
      if (formInput.id === "confirmPassword") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "ok".toUpperCase();
        pedingUserName.style.color = "";
        arrayNumbers[3] = true;
        countTrue();
        readyState.parentElement.style.opacity = "100%";
        const itemPeding = document.querySelector(`#${formInput.id}-peding`);
        itemPeding.style.color = "green";
        const linePeding = itemPeding.firstElementChild.nextElementSibling;
        linePeding.style.backgroundColor = "green";
      }
      if (formInput.id === "terms") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "ok".toUpperCase();
        pedingUserName.style.color = "";
        arrayNumbers[4] = true;
        countTrue();
        readyState.parentElement.style.opacity = "100%";
        const itemPeding = document.querySelector(`#${formInput.id}-peding`);
        itemPeding.style.color = "green";
        const linePeding = itemPeding.firstElementChild.nextElementSibling;
        linePeding.style.backgroundColor = "green";
      }
      if (formInput.classList.contains("form__input")) {
        errorMessage.textContent = "";
      }
    } else {
      if (formInput.id === "userName") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "invalid".toUpperCase();
        pedingUserName.style.color = "red";
        assignment.textContent = "Unassigned";
        assignment.style.color = "red";
        assignment.style.opacity = "100%";
        arrayNumbers[0] = false;
        countTrue();
        const itemPeding = document.querySelector(`#${formInput.id}-peding`);
        itemPeding.style.color = "red";
        itemPeding.classList.remove("opacity");
        const linePeding = itemPeding.firstElementChild.nextElementSibling;
        linePeding.style.backgroundColor = "red";
      }
      if (formInput.id === "email") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "invalid".toUpperCase();
        pedingUserName.style.color = "red";
        arrayNumbers[1] = false;
        countTrue();
        const itemPeding = document.querySelector(`#${formInput.id}-peding`);
        itemPeding.style.color = "red";
        itemPeding.classList.remove("opacity");
        const linePeding = itemPeding.firstElementChild.nextElementSibling;
        linePeding.style.backgroundColor = "red";
      }
      if (formInput.id === "password") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "invalid".toUpperCase();
        pedingUserName.style.color = "red";
        arrayNumbers[2] = false;
        countTrue();
        const itemPeding = document.querySelector(`#${formInput.id}-peding`);
        itemPeding.style.color = "red";
        itemPeding.classList.remove("opacity");
        const linePeding = itemPeding.firstElementChild.nextElementSibling;
        linePeding.style.backgroundColor = "red";
      }
      if (formInput.id === "confirmPassword") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "invalid".toUpperCase();
        pedingUserName.style.color = "red";
        arrayNumbers[3] = false;
        countTrue();
        const itemPeding = document.querySelector(`#${formInput.id}-peding`);
        itemPeding.style.color = "red";
        itemPeding.classList.remove("opacity");
        const linePeding = itemPeding.firstElementChild.nextElementSibling;
        linePeding.style.backgroundColor = "red";
      }
      if (formInput.id === "terms") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "required".toUpperCase();
        pedingUserName.style.color = "red";
        arrayNumbers[4] = false;
        countTrue();
        const itemPeding = document.querySelector(`#${formInput.id}-peding`);
        itemPeding.style.color = "red";
        itemPeding.classList.remove("opacity");
        const linePeding = itemPeding.firstElementChild.nextElementSibling;
        linePeding.style.backgroundColor = "red";
      }
      formInput.classList.add("form__input_invalid");
      errorMessage.classList.add("form__error");
      errorMessage.textContent = formInput.validationMessage;
      errorMessage.style.fontSize = "0.8em";
      imageChecked.style.display = "none";
      if (imageChecked.id === "terms") {
        imageChecked.style.display = "block";
      }
    }
    if (form.checkValidity()) {
      readyState.style.color = "green";
      submitButton.disabled = false;
      submitButton.style.cursor = "pointer";
      submitButton.classList.add("form__submitButton");
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        submitButton.style.backgroundColor = "black";
        submitButton.style.color = "white";
        submitButton.style.border = "#c0f538ad solid";
        submitButton.style.boxShadow = "none";
        submitButton.textContent = "Transmitting_";
        submitButton.style.color = "#c0f538ad";
        const fundBlack = form.querySelector(".form__fundBlack");
        fundBlack.style.display = "block";
        const userNameValue = form.querySelector(".form__userNameValue");
        userNameValue.textContent = assignment.textContent;
        userNameValue.style.color = "#15ff00";
        readyState.textContent = "provisioned";
        readyState.style.transition = "0.8s";
        readyState.style.fontSize = "2em";
        readyState.style.textShadow = "0 0 15px #15ff00cb";
      });
    } else {
      submitButton.classList.remove("form__submitButton");
      readyState.style.color = "";
      submitButton.disabled = true;
      submitButton.style.cursor = "not-allowed";
    }
    comparePasswords();
    LineStatePassword();
  });
}

export { formValidator };
