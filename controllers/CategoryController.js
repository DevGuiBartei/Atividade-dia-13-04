
import CategoryService from '../services/CategoryService.js'

class CategoryController {
async  index(req,res) {
    try {
        const categorias = await CategoryService.getAllCategories();
        res.json(categorias)
    } catch (error) {
        console.log(error);
        return res.status(500).jso3n({error: "Erro ao buscar produtos"});
    }   
}

async  store(req, res) {
    try {
        const categorias = req.body;

    await CategoryService.createCategories(categorias);
    res.status(201).json({message: "Categoria cadastrado com sucesso!"}) 
    } catch (error) {
     res.status(500).json({error: "Erro ao criar categoria"})   
    }

}

  async  update(req, res) {
        try {
            const { id } = req.params;
            const services = req.body;

            await CategoryService.updatecategories(id, services);
            res.status(201).json({message: "Categoria atualizado com sucesso!"})
        } catch (error) {
            res.json({error: "Erro ao atualizar produto!"})
        }
    }

    async  destroy(req, res) {
        try {
            const { id } = req.params;
            await CategoryService.deletCategoryes(id)
            res.status(200).json({message: "Categoria removido com sucesso!"})
        } catch (error) {
            res.json({message: "Erro ao remover categoria!"})
        }
    }
}

export default new CategoryController()