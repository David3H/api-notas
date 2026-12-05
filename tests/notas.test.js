const { media, aprobado, calificacion } = require('../src/notas');

describe('Pruebas de notas', () => {
  describe('Pruebas de media', () => {
    test('calcula la media de dos notas', () => {
      expect(media([5, 7])).toBe(6);
    });

    test('calcula la media de varias notas', () => {
      expect(media([5, 7, 9])).toBe(7);
    });

    test('redondea la media a dos decimales', () => {
      expect(media([7, 8, 8])).toBe(7.67);
    });

    test('lanza error con lista vacía o tipo inválido', () => {
      expect(() => media([])).toThrow('Hace falta al menos una nota');
      expect(() => media(null)).toThrow('Hace falta al menos una nota');
    });
  });
});

describe('Pruebas de aprobado', () => {
  describe('evalúa correctamente el límite de aprobado (4.9 vs 5.0)', () => {
    test('un 5 es un aprobado', () => {
      expect(aprobado(5)).toBe(true);
    });

    test('un 4,9 no es un aprobado', () => {
      expect(aprobado(4.9)).toBe(false);
    });
  });
});

describe('Pruebas de calificación', () => {
  describe('evalúa correctamente la calificación según la nota', () => {
    test('un 4,9 es un suspenso', () => {
      expect(calificacion(4.9)).toBe('Suspenso');
    });

    test('un 5 es un aprobado', () => {
      expect(calificacion(5)).toBe('Aprobado');
    });

    test('un 6 es un bien', () => {
      expect(calificacion(6)).toBe('Bien');
    });

    test('un 7,5 es un notable', () => {
      expect(calificacion(7.5)).toBe('Notable');
    });

    test('un 9 es un sobresaliente', () => {
      expect(calificacion(9)).toBe('Sobresaliente');
    });
  });
});


