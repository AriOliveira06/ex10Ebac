import { Cliente } from "./classes.js"
import { validarCliente, criarElemento } from "./util.js"

const API_URL = 'https://crudcrud.com/api/eebff01f7e5643109b5d70422447b023/clientes'

const nomeInput = document.getElementById('nome')
const emailInput = document.getElementById('email')
const btnCadastrar = document.getElementById('btnCadastrar')
const listaClientes = document.getElementById('listaClientes')


btnCadastrar.addEventListener('click', cadastrarCliente)

function cadastrarCliente() {
  const cliente = new Cliente(
    nomeInput.value,
    emailInput.value
  )

  if (!validarCliente(cliente)) {
    alert('Preencha todos os campos!')
    return
  }

  fetch(API_URL, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(cliente)
  }).then(() => {
    listarCampos()
    listarClientes()
  })
}

function listarClientes() {
  fetch(API_URL)
  .then(res => res.json())
  .then(clientes => {
    listaClientes.innerHTML = ''

    clientes.map(cliente => {
      const li = criarElemento(
        'li',
        `${cliente.nome} - ${cliente.email}`
      )

      const btnExcluir = criarElemento('button', 'Excluir')
      btnExcluir.addEventListener('click', () => excluirCliente(cliente._id))

      li.appendChild(btnExcluir)
      listaClientes.appendChild(li)
    })
  })
}

function excluirCliente(id) {
  fetch(`${API_URL}/${id}`, { method: 'DELETE' })
    .then(() => listarClientes())
}

function listarCampos() {
  nomeInput.value = ''
  emailInput.value = ''
}

listarClientes()
