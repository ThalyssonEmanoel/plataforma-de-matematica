import AulaController from "../controllers/AulaController.js"
import express from "express"
const router = express.Router();

import AuthMiddleware from "../middlewares/AuthMiddleware.js";
import PermissaoMiddleware from "../middlewares/permissaoMiddleware.js";


router
    router.get("/aula",AuthMiddleware ,AulaController.listarAll)
    router.get("/aula/:id",AuthMiddleware,AulaController.listarPorID)
    router.patch('/aula/:id',AulaController.atualizar);
    router.post('/aula',AulaController.inserir);
    router.post('/aula/status', AulaController.feito_status)//Falta documentar esse
    router.delete('/aula/:id', AulaController.deletar)

    export default router;