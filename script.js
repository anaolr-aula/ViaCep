async function buscarCep() {

    const cep = document.querySelector("#cep").value;
    const lista = document.querySelector("#dados");
  
   
    lista.innerHTML = "";
  
    if (!cep) {
      alert("Digite um CEP!");
      return;
    }
  
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();
  
      if (data.erro) {
        alert("CEP não encontrado!");
        return;
      }
  
      const item1 = document.createElement("li");
      item1.textContent = `Logradouro: ${data.logradouro}`;
      item1.classList.add("item");
  
      const item2 = document.createElement("li");
      item2.textContent = `Bairro: ${data.bairro}`;
      item2.classList.add("item")
  
      const item3 = document.createElement("li");
      item3.textContent = `Cidade: ${data.localidade}`;
      item3.classList.add("item")
  
      const item4 = document.createElement("li");
      item4.textContent = `UF: ${data.uf}`;
      item4.classList.add("item")
  
      lista.appendChild(item1);
      lista.appendChild(item2);
      lista.appendChild(item3);
      lista.appendChild(item4);
  
    } catch (error) {
      console.error(error);
      alert("Erro ao buscar CEP");
    }
  }

   function limparCampos(){
    const cep = document.querySelector("#cep");
    const lista = document.querySelector("#dados");

    lista.innerHTML="";
    cep.value = "";
    cep.placehoder = "Digite o cep"
    
  }