import { EyesToggle } from "./components/Eyes.js";
import { inputAddRequired } from "./components/Required.js";
import { formItems, submitButton } from "./components/Constants.js";

inputAddRequired();
EyesToggle();
inputValidator();

// Próximo passo: Adicione borda com a cor vermelha para erros de inputs, adicionando o modificador com uso de estado
// [ form__input_invalid:invalid ]
// e remova a opacidade do texto dos span para a mensagem de erro.

function inputValidator() {
  formItems.forEach((item) => {
    // console.log(item);
    if (item.classList.value === "form__input") {
      item.addEventListener("input", () => {
        if (item.checkValidity()) {
          item.classList.remove("form__input_invalid");
          item.classList.remove("form__errorMessage-Validation");
        } else {
          item.classList.add("form__input_invalid");
          if (item.classList.value === "form__errorMessage") {
            console.log(item);
          }
        }
        if (item.value === "") {
          item.classList.remove("form__input_invalid");
          item.classList.remove("form__errorMessage-Validation");
        }
      });
    }
  });
}
