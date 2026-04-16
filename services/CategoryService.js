
import ProdutoRepository from "../repositories/ProductRepository.js";
import CategoryModel from "../models/CategoryModel.js"
import CategoryRepository from "../repositories/CategoryRepository.js";
import ProductRepository from "../repositories/ProductRepository.js";



class CategoryService {
    async desativar(id) {
        if (!id || isNaN(id)) {
        throw new Error("ID da categoria é obrigatório")
        }

        const categoria = Categoria.getById(id);

        if (!categoria) {
            throw new Error("Categoria não encontrada!")
        }

        await Categoria.updateStatus(id, 0)

        await ProdutoRepository.desativarPorCategoria(id)

        return { message: "Categoria e produtos desativados com sucesso"}
    }

    async deletCategoryes(id) {

        const totalProdutos = await ProductRepository.countByCategoria(id);
        
        if(totalProdutos > 0) {
        throw new Error ("Não é possível excluir essa categoria com produtos vinculadoa a ela")
        }

        return await CategoryRepository.deletecategories(id)
    }

    async getAllCategories() {
        return await CategoryRepository.getAllcategories()
    }

    async createCategories(data) {
        let categoria = new CategoryModel(data);
        return await CategoryRepository.createcategories(categoria)
    }

    async updatecategories(id,data ) {
        const categoria = new CategoryModel(data)

        return await CategoryRepository.updatecategories(id, categoria


        ) 
    }


}


export default new CategoryService();
