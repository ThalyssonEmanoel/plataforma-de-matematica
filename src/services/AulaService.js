import AulaRepository from "../repositories/AulaRepository.js";
import AulaSchema from "../schemas/AulaSchemas.js";
import { APIErro } from "../utils/ApiError.js";
import  fs  from "fs";
import path from "path";

class AulaService {

    static async listar(parametros) {
        const parametrosValidados = AulaSchema.listarSchema.parse(parametros);
        const { page, perPage } = parametrosValidados;
        const offset = (page - 1) * perPage;

        if (parametrosValidados.titulo || parametrosValidados.modulo_id) {
            const filtroRepository = AulaRepository.createFilterAula(parametrosValidados);
            const aulas = await AulaRepository.findAllAulas({
                ...filtroRepository,
                skip: offset,
                take: perPage
            });
            if (aulas.length === 0) {
                throw new APIErro(404, [{ message: "Nenhuma aula encontrada.", }])
            }
            return aulas;
        }

        if (parametrosValidados.aluno_id) {
            const filtroRepository = AulaRepository.createFilterFeito(parametrosValidados);
            const aulasFeitasRevisadas = await AulaRepository.findAllFeitos({
                ...filtroRepository,
                skip: offset,
                take: perPage
            });
            if (aulasFeitasRevisadas.length === 0) {
                throw new APIErro(404, [{ message: "Nenhuma aula encontrada.", }])
            }
            return aulasFeitasRevisadas;
        }

        const todasAsAulas = await AulaRepository.findAllAulas({
            skip: offset,
            take: perPage
        });
        if (todasAsAulas.length === 0) {
            throw new APIErro(404, [{ message: "Nenhuma aula encontrada.", }])
        }
        return todasAsAulas;
    }

    static async listarPorID(idDoParam) {
        const IdValidado = AulaSchema.listarPorIdSchema.parse(idDoParam);

        const filtroDoRepository = AulaRepository.createFilterAula({ id: IdValidado.id });
        const aula = await AulaRepository.filtrarPorId(filtroDoRepository);

        if (!aula) {
            throw new APIErro(404, [{ message: "Nenhuma aula encontrada.", }])
        }
        return aula;
    }

    static async atualizar(parametros) {

        const parametrosValidados = AulaSchema.UpdateSchema.parse(parametros);

        const { id, modulo_id, titulo, video, descricao } = parametrosValidados;

        const aulaExist = await AulaRepository.buscarPorId(id);

        if (!aulaExist) {
            throw new APIErro(404, [{ message: "Nenhuma aula encontrada.", }])
        }

        const filtro = {
            where: { id: id },
            data: {
                modulo_id: modulo_id,
                titulo: titulo,
                video: video,
                descricao: descricao
            },
            select: {
                id: true,
                modulo_id: true,
                titulo: true,
                video: true,
                descricao: true
            }
        };

        return await AulaRepository.update(filtro);
    }

    static async create(parametros) {
        const insert = AulaSchema.schemaInsert.parse(parametros);

        const modulo = await AulaRepository.modulo_exist(insert.modulo_id);
        if (!modulo) {
            throw new APIErro(404, [{ message: "O modulo informado não existe.", }])
        }

        const AulaCriada = await AulaRepository.create(insert);
        return AulaCriada;
    }

    static async feito_status(parametros) {

        const parametrosValidados = AulaSchema.feito_status.parse(parametros);


        const aluno = await AulaRepository.buscarAluno(parametrosValidados.aluno_id);

        if (aluno == null) {
            throw new APIErro(404, [{ message: "Usuário não encontrado.", }])
        }

        const feito = await AulaRepository.buscarFeito(parametrosValidados);

        if (feito) {
            throw new APIErro(404, [{ message: "A aula já foi assistida.", }])
        }

        const AulaCriada = await AulaRepository.feito(parametrosValidados);

        return AulaCriada;
    }

    static async deletar(id) {
        const IdValidado = AulaSchema.Delet.parse(id);

        const filtroDoRepository = AulaRepository.createFilterAula({ id: IdValidado.id });
        const aulaExists = await AulaRepository.filtrarPorId(filtroDoRepository);

        if (!aulaExists) {
            throw new APIErro(404, [{ message: "Nenhuma aula encontrada.", }])
        };
        await AulaRepository.deleteArquivos(aulaExists.id)
        await AulaRepository.deleteFeito(aulaExists.id)

        const folderPath = path.join(process.cwd(), './uploads/arquivos', String(aulaExists.id));

        fs.rm(folderPath, { recursive: true, force: true }, (err) => {
            if (err) {
                console.error(`Erro ao apagar a pasta: ${err.message}`);
                return;
            }
            console.log('Pasta apagada com sucesso.');
        });

        const aulaDeletada = await AulaRepository.delete(aulaExists.id)

        return aulaDeletada;
    }
}

export default AulaService;
