import { form, submitButton } from "./Constants.js";

function inputValidator() {
  // Adiciona ouvinte de evento de leitura para o formulário inteiro.
  form.addEventListener("input", (item) => {
    const formInput = item.target; // Pega todos os campos que o usuário digitar e clicar dentro do formuário.
    const errorMessage = document.querySelector(
      `#errorMessage-${formInput.id}`,
    ); // Seleciona os elementos que tiverem linkado como ID de cada `input`.
    if (formInput.checkValidity()) {
      // Valida cada `input` de acordo com os dados fornecidos do usuário.
      formInput.classList.remove("form__input_invalid");
      errorMessage.classList.remove("form__error");
      if (formInput.classList.contains("form__input")) {
        errorMessage.textContent = "";
      }
    } else {
      formInput.classList.add("form__input_invalid");
      errorMessage.classList.add("form__error");
      errorMessage.textContent = formInput.validationMessage;
    }
    if (form.checkValidity()) {
      submitButton.disabled = false;
      submitButton.style.cursor = "pointer";
    } else {
      submitButton.disabled = true;
      submitButton.style.cursor = "not-allowed";
    }
  });
}

export { inputValidator };
