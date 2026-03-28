const API_URL = "https://crudcrud.com/api/b3fc442ffc7944e094f37d4de43eed6c/clientes";

// Função para listar clientes
async function listarClientes() {
  const response = await fetch(API_URL);
  const clientes = await response.json();

  const lista = document.getElementById("listaClientes");
  lista.innerHTML = "";

  clientes.forEach(cliente => {
    const li = document.createElement("li");
    li.textContent = `${cliente.nome} - ${cliente.email}`;

    const btnExcluir = document.createElement("button");
    btnExcluir.textContent = "Excluir";
    btnExcluir.onclick = () => excluirCliente(cliente._id);

    li.appendChild(btnExcluir);
    lista.appendChild(li);
  });
}

// Função para cadastrar cliente
document.getElementById("clienteForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, email })
  });

  listarClientes();
  e.target.reset();
});

// Função para excluir cliente
async function excluirCliente(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  listarClientes();
}

// Carregar lista ao iniciar
listarClientes();