import { assignment, form, readyNumber, submitButton } from "./Constants.js";
import { comparePasswords } from "./ComparePasswords.js";
import { LineStatePassword } from "./StatusLinePassword.js";

function formValidator() {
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
      }
      if (formInput.id === "email") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "ok".toUpperCase();
        pedingUserName.style.color = "";
      }
      if (formInput.id === "password") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "ok".toUpperCase();
        pedingUserName.style.color = "";
      }
      if (formInput.id === "confirmPassword") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "ok".toUpperCase();
        pedingUserName.style.color = "";
      }
      if (formInput.id === "terms") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "ok".toUpperCase();
        pedingUserName.style.color = "";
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
      }
      if (formInput.id === "email") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "invalid".toUpperCase();
        pedingUserName.style.color = "red";
      }
      if (formInput.id === "password") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "invalid".toUpperCase();
        pedingUserName.style.color = "red";
      }
      if (formInput.id === "confirmPassword") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "invalid".toUpperCase();
        pedingUserName.style.color = "red";
      }
      if (formInput.id === "terms") {
        const pedingUserName = document.querySelector(
          `#${formInput.id}-operator`,
        );
        pedingUserName.textContent = "required".toUpperCase();
        pedingUserName.style.color = "red";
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
