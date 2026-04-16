import pool from "../database/connection.js";

async function getAllcategories() {
    console.log( )
    const [rows] = await pool.query('SELECT * FROM Categorias')

    return rows;
}

async function getById(id) {
    const [rows] = await pool.query('SELECT * FROM categorias WHERE id = ?', [id])
    return rows[0]
}

async function updateStatus(id, status) {
    const [rows] = await pool.query('UPDATE categorias SET ststus = ? WHERE id =?', [status, id])
    return rows;
}

async function createcategories(categorias) {

    const [result] = await pool.query(`INSERT INTO categorias (nome, descricao, status
        ) VALUES (?,?, ?)`, 
        [categorias.nome,
        categorias.descricao, categorias.status]
    )

    return result.insertId;
    }


async function updatecategories(id, categorias) {
    const {
        nome,
        descricao,
    } = categorias;

    const [result] = await pool.query(`UPDATE categorias SET
        nome = ?,
        descricao = ?
        WHERE id = ?
        `, [
            nome,
            descricao,
            id
        ])
    return result.affectedRows;
}

    async function deletecategories(id) {
        const [result] = await pool.query(`DELETE FROM categorias WHERE id = ?`, [id])
        return result.affectedRows
    }


export default {getAllcategories, createcategories, updatecategories, deletecategories, getById, updateStatus}
