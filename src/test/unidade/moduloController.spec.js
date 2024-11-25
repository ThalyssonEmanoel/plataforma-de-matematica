import path from "path";
import request from 'supertest';
import app from '../../app';
import express from 'express';
import moduloService from "../../services/moduloService";
import { ZodError } from 'zod';
import faker from 'faker-br';
jest.mock('../../services/moduloService');

describe('modulo Controller',  () => {
    describe('GET /modulo',  () => {
        describe("500",()=>{
            it("Dever retornar o erro 500 ao listar modulo",async ()=> {
                moduloService.listar.mockRejectedValue(new Error('Erro desconhecido'));

                const response = await request(app).get('/modulo')

                expect(moduloService.listar).toHaveBeenCalled();
                expect(response.status).toBe(500);
                expect(response.body.data).toBeDefined();
                expect(response.body.message).toBeDefined();
                expect(response.body.error).toEqual(true);

            });
        });
    });
    
    describe('GET ID /modulo',  () => {
        describe("500",()=>{
            it("Dever retornar o erro 500 ao listar um modulo por id",async ()=> {
                moduloService.listarPorId.mockRejectedValue(new Error('Erro desconhecido'));
    
                const response = await request(app).get('/modulo/1')
    
                expect(moduloService.listarPorId).toHaveBeenCalled();
                expect(response.status).toBe(500);
                expect(response.body.data).toBeDefined();
                expect(response.body.message).toBeDefined();
                expect(response.body.error).toEqual(true);
    
            });
        });
});
// describe('POST /modulo', () => {
//     it('Deve retornar erro 500 para erros desconhecidos', async () => {
//         moduloService.inserir.mockRejectedValue(new Error('Ocorreu um erro interno no servidor!'));

//         const response = await request(app)
//             .post('/modulo')
//             .send({
//             turma_id: 1, titulo: 'titulo2', descricao: 'Descriçã2o de Teste', image: 'im2agem.png'
//             })
        
//         expect(moduloService.inserir).toHaveBeenCalled();
//         expect(response.status).toBe(500);
//         expect(response.body.data).toBeDefined();
//         expect(response.body.error).toBeDefined();
//         expect(response.body.code).toBeDefined();
//         expect(response.body.message).toBeDefined();
//         expect(response.body.errors).toBeDefined();
//         expect(response.body.errors[0].message).toBeDefined();
//     });
// });

// describe('patch /modulo',  () => {
//     describe("500",()=>{
//         it("Dever retornar o erro 500 ao tentar atualiza um modulo",async ()=> {
//             moduloService.atualizar.mockRejectedValue(new Error('Erro desconhecido'));

//             const response = await request(app)
//             .patch('/modulo/1')


//             expect(moduloService.atualizar).toHaveBeenCalled();
//             expect(response.status).toBe(500);
//             expect(response.body.data).toBeDefined();
//             expect(response.body.message).toBeDefined();
//             expect(response.body.error).toEqual(true);

//         });
//     });
// });    
});