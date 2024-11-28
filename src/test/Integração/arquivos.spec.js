import request from "supertest";
import { describe, expect, it} from '@jest/globals';
import app from '../../app.js'
import path from "path";
import fs from "fs";

let token = null
let arquivo2 = null
let arquivo1 = null

describe('Autenticação', () => {
    it("1-Deve chamar a rota de autenticação e pegar o token", async () => {
        const req = await request(app)
        .post('/login')
        .set("Accept", "aplication/json")
        .send({
            matricula:"12345",
            senha:"senhatest"
        })
        token = req.body.data.token
    })
});



describe('POST /arquivos - salva arquivos pdf.', () => {
    const filePath = path.resolve(process.cwd(), './src/test/arquivos/pdf.pdf');
    const fileErrado = path.resolve(process.cwd(), './src/test/arquivos/image.png');


    it('1- insere arquivos pdf em uma nova aula.', async () => {

        fs.promises.access(filePath)
            const res = await request(app)
                .post('/arquivos')
                .set("Accept", "application/json")
                .set("Authorization", `Bearer ${token}`)
                .field('aula_id', 2)
                .attach('conteudo', filePath)
                .attach('gabarito', filePath)
        
        expect(res.body.error).toEqual(false)
        expect(res.status).toBe(201)
        expect(res.body.message).toEqual("Requisição bem sucedida, recurso foi criado")

    })

    it('2- Gera erro se o tipo do arquivo não for o correto.', async () => {

        fs.promises.access(filePath)
            const res = await request(app)
                .post('/arquivos')
                .set("Accept", "application/json")
                .set("Authorization", `Bearer ${token}`)
                .field('aula_id', 1)
                .attach('conteudo', fileErrado)

            console.log(res)
        
            expect(res.body.error).toEqual(true)
            expect(res.status).toBe(400)
            expect(res.body.message).toEqual("Requisição com sintaxe incorreta ou outros problemas.")
    })

    it('3- Gera erro se a aula não existir.', async () => {

        fs.promises.access(filePath)
            const res = await request(app)
                .post('/arquivos')
                .set("Accept", "application/json")
                .set("Authorization", `Bearer ${token}`)
                .field('aula_id', 1345656)
                .attach('conteudo', filePath)
                .attach('gabarito', filePath)
        
        expect(res.body.error).toEqual(true)
        expect(res.status).toBe(404)
        expect(res.body.message).toEqual("O recurso solicitado não foi encontrado no servidor.")


    })

    it('4- Gera erro se não enviar nem um arquivo.', async () => {

        fs.promises.access(filePath)
            const res = await request(app)
                .post('/arquivos')
                .set("Accept", "application/json")
                .set("Authorization", `Bearer ${token}`)
                .field('aula_id', 2)

        
            expect(res.body.error).toBe(true);
            expect(res.status).toBe(400);
            expect(res.body.message).toBe("Requisição com sintaxe incorreta ou outros problemas.");
    })

    it('4- Gera erro se o id não for do tipo number.', async () => {

        fs.promises.access(filePath)
            const res = await request(app)
                .post('/arquivos')
                .set("Accept", "application/json")
                .set("Authorization", `Bearer ${token}`)
                .field('aula_id', "texto")
                .attach('conteudo', filePath)
                .attach('gabarito', filePath)

        
            expect(res.body.error).toBe(true);
            expect(res.status).toBe(400);
            expect(res.body.message).toBe("Requisição com sintaxe incorreta ou outros problemas.");
    })
})


describe('GET /arquivos/* - busca arquivos.', () => {

    it('1- Deve retornar o pdf informado na requisição.', async () => {

        const res = await request(app)
            .get('/arquivos/1/gabarito/pdf.pdf')
            .set("Accept", "application/json")
            .set("Authorization", `Bearer ${token}`)

        expect(res.status).toBe(200);
        expect(res.headers['content-type']).toBe('application/pdf');
        expect(Buffer.isBuffer(res.body)).toBe(true);
        expect(res.body.length).toBeGreaterThan(0);

    })

    it('2- Gera erro se o pdf não existir.', async () => {

        const res = await request(app)
            .get('/arquivos/arquivo/naoexiste.pdf')
            .set("Accept", "application/json")
            .set("Authorization", `Bearer ${token}`)
        
        expect(res.body.error).toEqual(true)
        expect(res.status).toBe(404)
        expect(res.body.message).toEqual("O recurso solicitado não foi encontrado no servidor.")
    })
})

describe('GET /arquivos - busca os arquivos de uma aula.', () => {

    it('1- Deve retornar todos os arquivos de uma aula.', async () => {

        const res = await request(app)
            .get('/arquivos')
            .set("Accept", "application/json")
            .set("Authorization", `Bearer ${token}`)
            .query({aula_id: 2})

        arquivo1 = res.body.data[0].id
        arquivo2 = res.body.data[1].id
        console.log(res.body)

        expect(res.body.error).toBe(false);
        expect(res.status).toBe(200);
        expect(res.body.message).toBe("Requisição bem sucedida.");
    });

    it('2- Deve retornar erro 400 quando o aula_id não for number', async () => {

        const res = await request(app)
            .get('/arquivos')
            .set("Accept", "application/json")
            .set("Authorization", `Bearer ${token}`)
            .query({aula_id: "texto"})

        expect(res.body.error).toBe(true);
        expect(res.status).toBe(400);
        expect(res.body.message).toBe("Requisição com sintaxe incorreta ou outros problemas.");
    })

    it('3- Deve retornar erro quando a aula informada não existir.', async () => {

        const res = await request(app)
            .get('/arquivos')
            .set("Accept", "application/json")
            .set("Authorization", `Bearer ${token}`)
            .query({aula_id: 13453453453})

        expect(res.body.error).toEqual(true)
        expect(res.status).toBe(404)
        expect(res.body.message).toEqual("O recurso solicitado não foi encontrado no servidor.")
    });
})

describe('Delete /arquivos - busca os arquivos de uma aula.', () => {

    it('1- Deve retornar todos os arquivos de uma aula.', async () => {

        const res = await request(app)
            .delete('/arquivos/'+arquivo1)
            .set("Accept", "application/json")
            .set("Authorization", `Bearer ${token}`)

        expect(res.body.error).toBe(false);
        expect(res.status).toBe(200);
        expect(res.body.message).toBe("Requisição bem sucedida.");
    });

    it('2- Deve retornar erro 400 quando o id for do tipo errado', async () => {

        const res = await request(app)
        .delete('/arquivos/texto')
            .set("Accept", "application/json")
            .set("Authorization", `Bearer ${token}`)

        expect(res.body.error).toBe(true);
        expect(res.status).toBe(400);
        expect(res.body.message).toBe("Requisição com sintaxe incorreta ou outros problemas.");
    })

    it('3- Deve retornar erro quando o id do arquivo não existir.', async () => {

        const res = await request(app)
            .delete('/arquivos/13453453')
            .set("Accept", "application/json")
            .set("Authorization", `Bearer ${token}`)

        expect(res.body.error).toEqual(true)
        expect(res.status).toBe(404)
        expect(res.body.message).toEqual("O recurso solicitado não foi encontrado no servidor.")
    });
})
