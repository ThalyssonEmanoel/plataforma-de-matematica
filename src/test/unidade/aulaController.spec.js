import path from "path";
import request from 'supertest';
import app from '../../app'; // Certifique-se de ajustar o caminho para o seu arquivo de aplicação
import AulaService from "../../services/AulaService";
import { ZodError } from 'zod';
import faker from 'faker-br';
jest.mock('../../services/AulaService');


describe('aula Controller',  () => {
    describe('GET /aula',  () => {
        describe("500",()=>{
            it("Dever retornar o erro 500 ao listar aulas",async ()=> {
                AulaService.listar.mockRejectedValue(new Error('Erro desconhecido'));

                const response = await request(app).get('/aula')

                expect(AulaService.listar).toHaveBeenCalled();
                expect(response.status).toBe(500);
                expect(response.body.data).toBeDefined();
                expect(response.body.message).toBeDefined();
                expect(response.body.error).toEqual(true);

            });
        });
    });

    describe('GET ID /aula',  () => {
        describe("500",()=>{
            it("Dever retornar o erro 500 ao listar aula por id",async ()=> {
                AulaService.listarPorID.mockRejectedValue(new Error('Erro desconhecido'));
    
                const response = await request(app).get('/aula/1')
    
                expect(AulaService.listarPorID).toHaveBeenCalled();
                expect(response.status).toBe(500);
                expect(response.body.data).toBeDefined();
                expect(response.body.message).toBeDefined();
                expect(response.body.error).toEqual(true);
    
            });
        });
    });

    describe('patch /aula',  () => {
        describe("500",()=>{
            it("Dever retornar o erro 500 ao tentar atualiza uma aula",async ()=> {
                AulaService.atualizar.mockRejectedValue(new Error('Erro desconhecido'));
    
                const response = await request(app).patch('/aula/4')
    
    
                expect(AulaService.atualizar).toHaveBeenCalled();
                expect(response.status).toBe(500);
                expect(response.body.data).toBeDefined();
                expect(response.body.message).toBeDefined();
                expect(response.body.error).toEqual(true);
    
            });
        });
    });    
    
    describe('POST /aula', () => {
        it('Deve retornar erro 500 para erros desconhecidos', async () => {
            AulaService.atualizar.mockRejectedValue(new Error('Ocorreu um erro interno no servidor!'));
    
            const response = await request(app)
                .post('/aula')
                .send({
                    titulo: faker.commerce.productName(), 
                    modulo_id: 2,
                    video: faker.internet.url(), 
                    descricao: faker.commerce.productMaterial(), 
                    pdf_questoes: "questoes1.pdf", 
                    pdf_resolucao: "gabarito1.pdf",
                })
            
            expect(AulaService.atualizar).toHaveBeenCalled();
            expect(response.status).toBe(500);
            expect(response.body.data).toBeDefined();
            expect(response.body.error).toBeDefined();
            expect(response.body.code).toBeDefined();
            expect(response.body.message).toBeDefined();
            expect(response.body.errors).toBeDefined();
            expect(response.body.errors[0].message).toBeDefined();
        });
    });

    // describe('post /aula inserir', () => {
    //     it('Deve retornar erro 400 quando tiver parametros errado erro do zod', async () => {
    //         AulaService.create.mockRejectedValue(new ZodError([{ message: 'sintax com erro' }]));
    
    //         const response = await request(app)
    //             .post('/aula')
    //             .send({titulo: faker.commerce.productName(), 
    //                 video: faker.internet.url(), 
    //                 descricao: faker.commerce.productMaterial(), 
    //                 pdf_questoes: true, 
    //                 pdf_resolucao: "gabarito1.pdf" });
            
    //                 console.log(response.body)
    //         expect(AulaService.create).toHaveBeenCalled();
    //         expect(response.status).toBe(400);
    //         expect(response.body.data).toBeDefined();
    //         expect(response.body.error).toBeDefined();
    //         expect(response.body.code).toBeDefined();
    //         expect(response.body.message).toBeDefined();
    //         expect(response.body.errors).toBeDefined();
    //     });
    // });
    

});

