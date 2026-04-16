import pool from "../database/connection.js";

class ProdutoRepository {
    async getAll() {
        const [rows] = await pool.query('SELECT * FROM produtos');
        return rows;
}

    async getById(id) {
        const [rows] = await pool.query('SELECT * FROM produtos WHERE id = ?', [id])
        return rows[0];
    }

    async countDestaques() {
        const [rows] = await pool.query('SELECT COUNT(*) as total FROM produtos WHERE destaque = 1')  // Retorna a quantiade de linhas em destaque
        return rows[0].total
    }

    async desativarPorCategoria(categoriaId) {
       await pool.query ("UPDATE, produtos SET status = 0 WHERE categoria_id = ?", [categoriaId])
    }

    async countByCategoria (categoriaId) {
        // Buscar a quantidade de produtods relacionados a uma categoria x 
        // Categoria ID 1
        // 20 produtos que estão relacionados com essa categoria
       const [rows] = await pool.query('SELECT COUNT(*) as TOTAL FROM produtos WHERE categoria_id = ?', [categoriaId])
       return rows[0].total;
    }

    async createProduct(produto) {
    const [result] = await pool.query(`INSERT INTO produtos (nome, descricao, preco, quantidade_estoque, status, destaque, marca, modelo, garantia_meses, categoria_id
        ) VALUES (?,?,?,?,?,?,?,?,?,?)`, 
        [
        produto.nome,
        produto.descricao,
        produto.preco,
        produto.quantidade_estoque,
        produto. status,
        produto. destaque,
        produto. marca,
        produto. modelo,
        produto.garantia_meses,
        produto.categoria_id
        ]
    )

    return result.insertId;
}

    
    async updateProduct(id, produto) {

        console.log("ESTOU AQUI: ", id, produto)
    const [result] = await pool.query(`UPDATE produtos SET
        nome = ?,
        descricao = ?,
        preco = ?,
        quantidade_estoque = ?,
        status = ?,
        destaque = ?,
        marca = ?,
        modelo = ?,
        garantia_meses = ?,
        categoria_id = ?
        WHERE id = ?
        `, [
            produto.nome,
            produto.descricao,
            produto.preco,
            produto.quantidade_estoque,
            produto.status,
            produto.destaque,
            produto.marca,
            produto.modelo,
            produto.garantia_meses,
            produto.categoria_id,
            id
        ])
    return result.affectedRows;
}

    async deleteProduct(id) {
        const [result] = await pool.query(`DELETE FROM Produtos WHERE id = ?`, [id])
        return result.affectedRows
}
    
}

export default new ProdutoRepository