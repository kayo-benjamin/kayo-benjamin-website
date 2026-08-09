import { describe, expect, it } from 'vitest';
import { contactController } from './contact-controller';

describe('contact controller', () => {
  it('rejeita mensagens inválidas sem tentar entregá-las', async () => {
    const result = await contactController({ method: 'POST', body: { name: '', email: 'inválido', message: 'curta', consent: false } });

    expect(result.status).toBe(422);
    expect(result.body).toMatchObject({ error: { code: 'VALIDATION_ERROR' } });
  });

  it('expõe indisponibilidade de entrega sem descartar uma mensagem válida', async () => {
    const result = await contactController({
      method: 'POST',
      body: { name: 'Pessoa Teste', email: 'pessoa@example.com', message: 'Gostaria de conversar sobre um novo projeto para minha empresa.', consent: true },
    });

    expect(result.status).toBe(503);
    expect(result.body).toMatchObject({ error: { code: 'CONTACT_DELIVERY_UNAVAILABLE' } });
  });
});
