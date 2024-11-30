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
    
        
describe('modulo Controller',  () => {
    describe("500",()=>{
        it("Dever retornar o erro 500 ao tentar deletar um modulo",async ()=> {
            moduloService.deletar.mockRejectedValue(new Error('Erro desconhecido'));

            const response = await request(app)
            .delete('/modulo/1')


            expect(moduloService.deletar).toHaveBeenCalled();
            expect(response.status).toBe(500);
            expect(response.body.data).toBeDefined();
            expect(response.body.message).toBeDefined();
            expect(response.body.error).toEqual(true);

        });
    });
    describe('modulo Controller', () => {
      describe('GET /modulo/:id', () => {
        describe("500", () => {
          it("Dever retornar o erro 500 ao listar modulo por id", async () => {
            moduloService.listarPorId.mockRejectedValue(new Error('Erro desconhecido'));

            const response = await request(app).get('/modulo/1');

            expect(moduloService.listarPorId).toHaveBeenCalledWith(1);
            expect(response.status).toBe(500);
            expect(response.body.data).toBeDefined();
            expect(response.body.message).toBeDefined();
            expect(response.body.error).toEqual(true);
          });
        });
      describe('modulo Controller', () => {
        describe('PATCH /modulo/:id', () => {
          describe("500", () => {
        it("Dever retornar o erro 500 ao tentar atualizar um modulo", async () => {
          moduloService.atualizar.mockRejectedValue(new Error('Erro desconhecido'));

          const response = await request(app)
            .patch('/modulo/1')
            .send({
          turma_id: 1,
          titulo: "Novo Título",
          descricao: "Nova Descrição"
            });

            expect(response.status).toBe(500);
            expect(response.body.data).toBeDefined();
            expect(response.body.message).toBeDefined();
            expect(response.body.error).toEqual(true);
        });
          });
        describe('modulo Controller', () => {
          describe('POST /modulo', () => {
            describe("500", () => {
              it("Dever retornar o erro 500 ao tentar inserir um modulo", async () => {
                moduloService.inserir.mockRejectedValue(new Error('Erro desconhecido'));

                const response = await request(app)
                  .post('/modulo')
                  .send({
                    turma_id: 1,
                    titulo: "Título",
                    descricao: "Descrição"
                  });


                expect(response.status).toBe(500);
                expect(response.body.data).toBeDefined();
                expect(response.body.message).toBeDefined();
                expect(response.body.error).toEqual(true);
              });
            });
          });
        });
        });
      });
      });
    });

});
});
