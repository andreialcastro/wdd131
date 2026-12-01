
// SELECIONAR ELEMENTOS DO FORMULÁRIO

const formulario = document.querySelector("#contato-form");
const preferencia = document.querySelector("#preferencia");
const mensagemStatus = document.querySelector("#mensagem-status");

// CARREGAR PREFERÊNCIA SALVA

function carregarPreferencia() {

    const preferenciaSalva = localStorage.getItem("preferenciaContato");

    if (preferenciaSalva && preferencia) {
        preferencia.value = preferenciaSalva;
    }
}

// SALVAR PREFERÊNCIA DO VISITANTE

function salvarPreferencia() {

    localStorage.setItem("preferenciaContato", preferencia.value);

}

// PROCESSAR FORMULÁRIO

function processarFormulario(evento) {

    evento.preventDefault();

    if (formulario.checkValidity()) {

        mensagemStatus.textContent = `
            Os campos foram preenchidos corretamente!
            Este formulário está em modo de demonstração
            e ainda não envia mensagens para a clínica.
        `;

        formulario.reset();

        carregarPreferencia();

    } else {

        mensagemStatus.textContent = `
            Por favor, verifique os campos obrigatórios.
        `;

        formulario.reportValidity();
    }
}

// EVENTO DE ALTERAÇÃO DA PREFERÊNCIA

preferencia.addEventListener("change", salvarPreferencia);

// EVENTO DE ENVIO DO FORMULÁRIO

formulario.addEventListener("submit", processarFormulario);

// EXECUTAR AO CARREGAR A PÁGINA

carregarPreferencia();
