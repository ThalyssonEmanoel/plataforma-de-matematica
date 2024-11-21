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
});