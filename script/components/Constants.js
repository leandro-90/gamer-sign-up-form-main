const assignment = document.getElementsByClassName(
  "form-Read-State__unassigned",
)[0];
let readyNumber = Number(
  document.querySelector(".form-Read-State__readyNumber").textContent,
);
const form = document.getElementsByTagName("form")[0];
const pending = [
  ...document.getElementsByClassName("form-Read-State__pending"),
];
const statusLinePassword = [
  ...form.getElementsByClassName("form__input-statusLine"),
];
const inputs = [...form.getElementsByClassName("form__input")];
const inputCheckBox = form.getElementsByClassName("form__inputCheckbox")[0];
const error = form.getElementsByClassName("form__error");
const formItems = [...inputs, inputCheckBox, ...error];
const checkedTerm = form.getElementsByClassName("form__inputCheckbox-Image")[0];
const submitButton = form.getElementsByClassName(
  "form__buttonSubmit-disabled",
)[0];
const eyeContainer = form.getElementsByClassName("form__eyeContainer");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmPassword");
const textHintPassword = form.querySelector(".form__passwordHintMessage");

export {
  assignment,
  readyNumber,
  checkedTerm,
  form,
  inputCheckBox,
  pending,
  statusLinePassword,
  eyeContainer,
  submitButton,
  inputs,
  formItems,
  password,
  confirmPassword,
  textHintPassword,
};
