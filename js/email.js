// Carrega o EmailJS e inicializa
document.addEventListener("DOMContentLoaded", function () {

    // Carrega a biblioteca EmailJS dinamicamente
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    
    script.onload = function () {
        emailjs.init({
            publicKey: "axQh2YExaor5PFnCP",
            blockHeadless: true,
            blockList: {
                list: ["foo@emailjs.com", "bar@emailjs.com"],
                watchVariable: "jonpasquadev@gmail.com",
            },
        });
    };
    
    document.head.appendChild(script);
    function exibirMensagemRetorno(mensagem, corBootstrap) {
        const divMensagem = document.getElementById("mensagem-status");
        if (divMensagem) {
            divMensagem.innerHTML = `<span class="badge bg-${corBootstrap} p-2 fs-6 w-100">${mensagem}</span>`;
            
            // Remove a mensagem após 5 segundos
            setTimeout(() => {
                divMensagem.innerHTML = "";
            }, 5000);
        }
    }

    // Adiciona evento ao formulário quando o DOM estiver carregado
    const form = document.getElementById("myForm");
    
    if (form) {
        form.addEventListener("submit", async function (event) {
            event.preventDefault(); // Impede o envio padrão do botão type="submit"

            // Seleciona o botão para dar feedback visual enquanto processa
            const btnSubmit = form.querySelector('button[type="submit"]');
            const textoBotaoOriginal = btnSubmit.textContent;
            
            btnSubmit.textContent = "Enviando, aguarde...";
            btnSubmit.disabled = true;

            try {
                // Substituído o seletor "#myForm" como string pela referência física de "form" DOM HTML Element
                await Promise.all([
                    emailjs.sendForm("service_lld2w3m", "template_3hd9glo", form),
                    emailjs.sendForm("service_lld2w3m", "template_i6c4j94", form)
                ]);

                form.reset();
                exibirMensagemRetorno("Mensagem enviada com sucesso!", "success");

            } catch (error) {
                console.error("Erro ao enviar e-mails via EmailJS:", error);
                
                exibirMensagemRetorno("Ocorreu um erro ao enviar. Tente novamente ou use o WhatsApp.", "danger");
            } finally {
                btnSubmit.textContent = textoBotaoOriginal;
                btnSubmit.disabled = false;
            }
        });
    }
});