class contato {
    constructor(nome, sobrenome, email, cpf, telefone, contatoOpcao) {
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.email = email;
        this.cpf = cpf;
        this.telefone = telefone;
        this.contatoOpcao = contatoOpcao;
    }
}

function Post(form) {
    if (window.event) {
        window.event.preventDefault();
    }

    let data = new contato(
        form.elements.namedItem("nome").value,
        form.elements.namedItem("sobrenome").value, 
        form.elements.namedItem("email").value, 
        form.elements.namedItem("cpf").value, 
        form.elements.namedItem("telefone").value, 
        form.elements.namedItem("contato").value
    );

    console.log("--- Informações do Formulário Guardadas ---");
    console.log(data);

    Enviar(data.nome);

    form.reset();
}

function Enviar(nomeUsuario) {

    var nome = nomeUsuario;

    if (nome && nome != "") {
        alert('Obrigado sr(a) ' + nome + ' os seus dados foram encaminhados com sucesso');
    }
}

document.addEventListener("DOMContentLoaded", () => {
    let btnSubmit = document.querySelector(".forms form button[type='submit']");
    if (btnSubmit) {
        btnSubmit.style.transition = "all 0.3s ease";
        btnSubmit.addEventListener("mouseenter", () => {
            btnSubmit.style.transform = "scale(1.05)";
            btnSubmit.style.backgroundColor = "#002c5c";
        });
        btnSubmit.addEventListener("mouseleave", () => {
            btnSubmit.style.transform = "scale(1)";
            btnSubmit.style.backgroundColor = "";
        });
    }
});