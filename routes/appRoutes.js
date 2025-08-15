import express from 'express'
import { buscador, categoria, inicio, noEncontrado } from '../controllers/appController.js'

const router = express.Router()

//Pagina de Inicio
router.get('/', inicio)

//Categorias
router.get('/categorias/:id', categoria)

//Paginas 404
router.get('/404', noEncontrado)

//Buscador
router.post('/buscador', buscador)

router.get('/buscador', (req, res) => res.redirect('/'))


export default router