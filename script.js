function mostrarMensagem(texto, cor){

    let msg = document.getElementById("mensagem");

    msg.innerHTML = texto;
    msg.style.backgroundColor = cor;
    msg.style.display = "block";

    setTimeout(() => {
        msg.style.display = "none";
    },3000);
}

const cadastroForm = document.getElementById("cadastroForm");

if(cadastroForm){

    cadastroForm.addEventListener("submit", function(e){

        e.preventDefault();

        let nome = document.getElementById("nome").value.trim();
        let nascimento = document.getElementById("nascimento").value;
        let sexo = document.getElementById("sexo").value;
        let mae = document.getElementById("mae").value.trim();
        let cpf = document.getElementById("cpf").value.trim();
        let celular = document.getElementById("celular").value.trim();
        let fixo = document.getElementById("fixo").value.trim();
        let endereco = document.getElementById("endereco").value.trim();
        let login = document.getElementById("login").value.trim();
        let senha = document.getElementById("senha").value.trim();
        let confirmar = document.getElementById("confirmarSenha").value.trim();

        let telefoneRegex = /^\(\+55\)\d{2}-\d{8}$/;
        let loginRegex = /^[A-Za-z]{6}$/;
        let senhaRegex = /^[A-Za-z]{8}$/;

        if(
            nome === "" ||
            nascimento === "" ||
            sexo === "" ||
            mae === "" ||
            cpf === "" ||
            celular === "" ||
            fixo === "" ||
            endereco === "" ||
            login === "" ||
            senha === ""
        ){
            mostrarMensagem("Preencha todos os campos.","red");
            return;
        }

        if(nome.length < 15 || nome.length > 60){
            mostrarMensagem("Nome deve ter entre 15 e 60 caracteres.", "red");
            return;
        }

        if(!telefoneRegex.test(celular)){
            mostrarMensagem("Celular inválido. Use (+55)XX-XXXXXXXX", "red");
            return;
        }

        if(!telefoneRegex.test(fixo)){
            mostrarMensagem("Telefone fixo inválido. Use (+55)XX-XXXXXXXX", "red");
            return;
        }

        if(!loginRegex.test(login)){
            mostrarMensagem("Login deve ter exatamente 6 letras.", "red");
            return;
        }

        if(!senhaRegex.test(senha)){
            mostrarMensagem("Senha deve ter exatamente 8 letras.", "red");
            return;
        }

        if(senha !== confirmar){
            mostrarMensagem("As senhas não são iguais.", "red");
            return;
        }

        let usuario = {
            nome,
            nascimento,
            sexo,
            mae,
            cpf,
            celular,
            fixo,
            endereco,
            login,
            senha
        };

        localStorage.setItem("usuario", JSON.stringify(usuario));

        mostrarMensagem("Cadastro realizado com sucesso!", "green");

        setTimeout(() => {
            window.location.href = "login.html";
        },1500);

    });

}

function fazerLogin(){

    let login = document.getElementById("login").value.trim();
    let senha = document.getElementById("senha").value.trim();

    let usuario = JSON.parse(localStorage.getItem("usuario"));

    if(login === "" || senha === ""){
        mostrarMensagem("Preencha todos os campos.", "red");
        return;
    }

    if(!usuario){
        mostrarMensagem("Nenhum usuário cadastrado.", "red");
        return;
    }

    if(login === usuario.login && senha === usuario.senha){

        localStorage.setItem("usuarioLogado", login);

        mostrarMensagem("Login realizado com sucesso!", "green");

        setTimeout(() => {
            window.location.href = "principal.html";
        },1000);

    }else{
        mostrarMensagem("Login ou senha inválidos.", "red");
    }
}

if(document.getElementById("usuario")){

    let usuarioLogado = localStorage.getItem("usuarioLogado");

    if(!usuarioLogado){
        window.location.href = "login.html";
    }else{
        document.getElementById("usuario").innerHTML =
        "Bem-vindo, " + usuarioLogado;
    }
}

function logout(){

    localStorage.removeItem("usuarioLogado");

    window.location.href = "login.html";
}