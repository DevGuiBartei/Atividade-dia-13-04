import ProductModel from "../models/ProductModel.js"
import CategoryRepository from "../repositories/CategoryRepository.js"
import ProductRepository from "../repositories/ProductRepository.js";
import { validarCamposObrigatorios, validarPreco, validaarEstoque } from "../validators/product.validator.js";

class ProductService{
     async listar(){
        return await ProductRepository.getAll()
    }


    async criarProduto(data) {
       validarCamposObrigatorios(data)
       validarPreco(data)
       validaarEstoque(data)


    // getById (idCorreto)
    // Vai me retornar todas as funções da cateforia
      let categoria = await CategoryRepository.getById(data.categoria_id)

      if (!categoria) {
        throw new Error("Categoria não existe")
      }

      if (categoria.status === 0) {
        throw new Error("Não é possíovel cadastrar produto em categoria desativada!")
      }


    //   DESAFIO PROFESSOR

      if (data.destaque) {
        const verificarDestaque = await ProductRepository.countDestaques()

        if(verificarDestaque >= 5) {
            throw new Error("O limite de produtos em destaques foi atingido!")
        }
      }

    // Model -> Cuida da estura dos dados
       const produto = new ProductModel(data)

       // Repository -> Cuida do banco (INSERT< UPDATE< SELECT) 
       return await ProductRepository.createProduct(produto);
    }









    async update(id, data) {
        if (!id) {
            throw new Error("ID do produto é obrigatório")
        }

        const produtoAtual = await ProductRepository.getById(id);

        if (!produtoAtual) {
            throw new Error("Produto não encontrado!")
        }


        if(data.categoria_id) {
            const categoria = await CategoryRepository.getById(data.categoria_id)

            if(!categoria || categoria.status === 0) {
                throw new Error("Categoria inválida ou desativada!")
            }
        }

        validarCamposObrigatorios(data)
        validarPreco(data)
        validaarEstoque(data)


    
        if (data.destaque && !produtoAtual.destaque) {
            const totalDestaques = await ProductRepository.countDestaques();

            if(totalDestaques >= 5) {
                throw new Error("Limitw de podutos em destaque foi atingido")
            }
        }

        const produto = new ProductModel(data)
        console.log(id, produto)
        return await ProductRepository.updateProduct(id, produto)
    }

    async deletar(id) {
        if (!id) {
            throw new Error("ID do produto é obrigatorio")
        }

         return await ProductRepository.deleteProduct(id)
    }
}

export default new ProductService();