//vou começar recolhendo os itens 
const inputTarefa = document.querySelector('.tarefa-input');
const botaoInserir = document.querySelector('.bt-enviar');
const lista = document.querySelector('.Lista');
const mensagem = document.querySelector('.mensagem')

function capturarTarefa(){
    //peguei oq estava dentro do input da tarefa
    let tarefa = (inputTarefa.value);
    //verificando se nao esta vazio
    if(tarefa == ""){
        return mensagem.innerHTML = "Insira algo dentro da caixa de texto."
    }else{
    //criando a lista no html
    let item = document.createElement('li');
    //inserindo a tarefa dentro do item
    item.textContent = tarefa;
    //inserindo a tarefa dentro da lista
    lista.appendChild(item);

    //esvaziando a caixa
    inputTarefa.value = ""
    mensagem.innerHTML = ""

    };
};


    botaoInserir.addEventListener("click", capturarTarefa)
