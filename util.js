export function validarCliente(cliente) {
    return cliente.nome.trim() !== '' && cliente.email.trim() !== ''
}

export function criarElemento(tag, texto = '') {
    const el = document.createElement(tag)
    el.innerText = texto
    return el
}