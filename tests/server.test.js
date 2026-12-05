const server = require('../src/server');

let baseUrl;

beforeAll((done) => {
    server.listen(0, () => {
        const { port } = server.address();
        baseUrl = `http://localhost:${port}`;
        done();
    });
});

afterAll((done) => {
    server.closeAllConnections();
    server.close(done);
});

describe('Pruebas del servidor', () => {
    test('GET / responde con mensaje de bienvenida', async () => {
        const res = await fetch(`${baseUrl}/`);
        expect(res.status).toBe(200);
        expect(await res.json()).toEqual({ mensaje: 'API de notas CESA7000' });
    });

    test('GET /media calcula media y aprobado correctamente', async () => {
        const res = await fetch(`${baseUrl}/media?notas=5,7,9`);
        expect(res.status).toBe(200);
        expect(await res.json()).toEqual({ media: 7, aprobado: true });
    });

    test('GET /media devuelve error 400 ante parámetros faltantes o inválidos', async () => {
        expect((await fetch(`${baseUrl}/media`)).status).toBe(400);
        expect((await fetch(`${baseUrl}/media?notas=5,abc`)).status).toBe(400);
    });

    test('GET /calificacion devuelve calificación o error 400', async () => {
        const resOk = await fetch(`${baseUrl}/calificacion?nota=7.5`);
        expect(resOk.status).toBe(200);
        expect(await resOk.json()).toEqual({ nota: 7.5, calificacion: 'Notable' });

        const resBad = await fetch(`${baseUrl}/calificacion?nota=-2`);
        expect(resBad.status).toBe(400);
    });

    test('Rutas inexistentes devuelven 404 y métodos distintos de GET devuelven 405', async () => {
        expect((await fetch(`${baseUrl}/no-existe`)).status).toBe(404);
        expect((await fetch(`${baseUrl}/`, { method: 'POST' })).status).toBe(405);
    });
});  
