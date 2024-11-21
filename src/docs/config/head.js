//routes
import authPaths from "../routes/auth.js";
import turmaPaths from "../routes/turma.js"
import moduloRoutes from "../routes/modulo.js";
import usuarioCsvRoutes from "../routes/usuario-csv.js";
import aulaRoutes from "../routes/aula.js";
import usuarioRoutes from "../routes/usuario.js"; 
//schemas
import usuarioCsvSchema from "../schemas/usuario-csvSchemaDoc.js";
import authSchemas from "../schemas/authSchema.js";
import loginSchema from "../schemas/loginSchemaDoc.js"
import turmaSchema from "../schemas/turmaSchema.js";
import aulaSchema from "../schemas/aulaSchemaDoc.js";
import moduloSchema from "../schemas/moduloSchemaDoc.js";
import usuarioSchema from "../schemas/usuarioSchema.js";

// Função para definir as URLs do servidor dependendo do ambiente
const getServersInCorrectOrder = () => {
    const devUrl = { url: "http://localhost:3051" };
    const prodUrl = { url: "http://localhost:3051" };

    if (process.env.NODE_ENV === "production") return [prodUrl, devUrl];
    else return [devUrl, prodUrl];
};

// Função para obter as opções do Swagger
const getSwaggerOptions = () => {
    return {
        swaggerDefinition: {
            openapi: "3.0.0",
            info: {
                title: "Plataforma de matemática",
                version: "1.0-alpha",
                description: "Plataforma de matemática\n\nÉ necessário autenticar com token JWT antes de utilizar as rotas, a rota /login deverá ser feita utilizando uma matricula e senha válidas.",
            },
            servers: getServersInCorrectOrder(),
            tags: [
                {
                    name: "Login",
                    description: "Rotas para autenticação"
                },
                {
                    name: "Aulas",
                    description: "Rotas para gestão de aulas"
                },
                {
                    name: "Módulos",
                    description: "Rotas para gestão de modulos"
                },
                {
                    name: "Turmas",
                    description: "Rotas para gestão de turmas"
                },
                {
                    name: "Usuários", 
                    description: "Rotas para gestão de usuários"
                },
                {
                    name: "Usuários/csv", 
                    description: "Rotas para inserir usuários utilizando um arquivo no formato CSV"
                },
            ],
            paths: {
                ...authPaths,
                ...turmaPaths,
                ...moduloRoutes,
                ...usuarioCsvRoutes,
                ...aulaRoutes,
                ...usuarioRoutes,
            },
            components: {
                securitySchemes: {
                    bearerAuth: {
                        type: "http",
                        scheme: "bearer",
                        bearerFormat: "JWT"
                    }
                },
                schemas: {
                    ...authSchemas,
                    ...turmaSchema,
                    ...loginSchema,
                    ...moduloSchema,
                    ...usuarioCsvSchema,
                    ...aulaSchema,
                    ...usuarioSchema,
                }
            },
            security: [{
                bearerAuth: []
            }]
        },
        apis: ["./src/routes/*.js"]
    };
};

export default getSwaggerOptions;