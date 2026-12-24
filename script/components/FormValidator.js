import { assignment, form, readyNumber, submitButton } from "./Constants.js";
import { comparePasswords } from "./ComparePasswords.js";
import { LineStatePassword } from "./StatusLinePassword.js";

function formValidator() {
  let arrayNumbers = [false, false, false, false, false];
  function countTrue() {
    const countTrue = arrayNumbers.filter((item) => item === true).length;
    readyNumber.textContent = countTrue;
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
        arrayNumbers[0] = true;
        countTrue();
        console.log(countTrue());
        console.log(arrayNumbers);
      }
      if (formInput.id === "email") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "ok".toUpperCase();
        pedingUserName.style.color = "";
        arrayNumbers[1] = true;
        countTrue();
        console.log(arrayNumbers);
      }
      if (formInput.id === "password") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "ok".toUpperCase();
        pedingUserName.style.color = "";
        arrayNumbers[2] = true;
        countTrue();
        console.log(arrayNumbers);
      }
      if (formInput.id === "confirmPassword") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "ok".toUpperCase();
        pedingUserName.style.color = "";
        arrayNumbers[3] = true;
        countTrue();
        console.log(arrayNumbers);
      }
      if (formInput.id === "terms") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "ok".toUpperCase();
        pedingUserName.style.color = "";
        arrayNumbers[4] = true;
        countTrue();
        console.log(arrayNumbers);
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
        arrayNumbers[0] = false;
        countTrue();
      }
      if (formInput.id === "email") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "invalid".toUpperCase();
        pedingUserName.style.color = "red";
        arrayNumbers[1] = false;
        countTrue();
      }
      if (formInput.id === "password") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "invalid".toUpperCase();
        pedingUserName.style.color = "red";
        arrayNumbers[2] = false;
        countTrue();
      }
      if (formInput.id === "confirmPassword") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "invalid".toUpperCase();
        pedingUserName.style.color = "red";
        arrayNumbers[3] = false;
        countTrue();
      }
      if (formInput.id === "terms") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "required".toUpperCase();
        pedingUserName.style.color = "red";
        arrayNumbers[4] = false;
        countTrue();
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
      submitButton.disabled = false;
      submitButton.style.cursor = "pointer";
    } else {
      submitButton.disabled = true;
      submitButton.style.cursor = "not-allowed";
    }
    comparePasswords();
    LineStatePassword();
  });
}

export { formValidator };
