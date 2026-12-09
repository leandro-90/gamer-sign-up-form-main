const readyState = document.getElementsByClassName(
  "form-Read-State__readyState",
);
const assignment = document.getElementsByClassName(
  "form-Read-State__unassigned",
);
const pending = document.getElementsByClassName("form-Read-State__pending");
const form = document.getElementsByClassName("form");
const inputsForm = document.getElementsByClassName("form__input");
const inputCheckBox = document.getElementsByClassName("form__inputCheckbox")[0];
const checkedTerm = document.getElementsByClassName(
  "form__inputCheckbox-Image",
)[0];
const buttonSubmit = document.getElementsByClassName("form__buttonSubmit");
const statusLinePassword = document.getElementsByClassName(
  "form__input-statusLine",
);
const errorMessage = document.getElementsByClassName(
  "form__errorMessage-Validation",
);
const eyeContainer = document.getElementsByClassName("form__eyeContainer");

export {
  assignment,
  buttonSubmit,
  checkedTerm,
  errorMessage,
  form,
  inputCheckBox,
  inputsForm,
  pending,
  readyState,
  statusLinePassword,
  eyeContainer,
};
