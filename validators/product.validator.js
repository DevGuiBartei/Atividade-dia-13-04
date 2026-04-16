export function validarCamposObrigatorios(produto) {
    const camposObrigatorios = ["nome", "preco", "descricao"];
    const camposFaltando = []

    camposObrigatorios.forEach((campo) => {

        // .trim() -> Serve para remover espaços
        if(produto[campo] === undefined || produto[campo] === null || produto[campo].toString().trim() === "") {
           
            camposFaltando.push(campo)
        }
    })

    if (camposFaltando.length > 0) {
        // .join() -> É utilizado para juntar, transformar todos os elementos de array em uma única string
        // ex -> const frutas = ["Maça", "Banana", "Uva"];
        // console.log(frutas.join()) ->Maça,Banana,Uva
        // .join(",")
        throw new Error(`Campos obrigatórios são preenchidos: ${camposFaltando.join(",")}`)
    }
}

export function validarPreco(produto) {
    // typeof -> Determina o tipo do dado
    if(typeof produto.preco !== "number" || produto.preco <= 0) {
        throw new Error("Preço deve ser um número maior que 0")
    }
}

export function validaarEstoque(produto) {
    if(produto.estoque === null || produto.estoque < 0) {
        throw new Error("Estoque não pode ser negativo!")
    }
}