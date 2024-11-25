import request from 'supertest';
import express from 'express';
import AulaController from '../../controllers/AulaController.js';
import { sendError } from '../../utils/messages.js';
import path from 'path';


jest.mock('../../utils/messages.js');

const app = express();
app.get('/buscar-arquivo/:fileName', AulaController.buscar_arquivo);

describe('buscar_arquivo Controller', () => {
  it('should return 500 when an internal server error occurs', async () => {

    jest.spyOn(path, 'join').mockImplementation(() => {
      throw new Error('Erro interno simulado');
    });


    sendError.mockImplementation((res, status, message) => {
      res.status(status).json({ error: message });
    });

    const response = await request(app)
      .get('/buscar-arquivo/test.pdf'); 

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: 'Ocorreu um erro interno no servidor!' });
    

    path.join.mockRestore();
  });
});
