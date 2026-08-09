import { errorResult, json, methodNotAllowed, type ApiHandler } from '../http/types.js';
import { deliverContactSubmission, isAllowedOrigin, validateContactSubmission } from '../services/contact-service.js';

export const contactController: ApiHandler = async (request) => {
  if (request.method !== 'POST') return methodNotAllowed(['POST']);

  const origin = request.headers?.origin;
  if (typeof origin === 'string' && !isAllowedOrigin(origin)) {
    return errorResult(403, 'ORIGIN_NOT_ALLOWED', 'Origem não autorizada.');
  }

  const validation = validateContactSubmission(request.body);
  if (!validation.ok) {
    return errorResult(422, 'VALIDATION_ERROR', 'Revise os campos destacados.', validation.fields);
  }

  try {
    const result = await deliverContactSubmission(validation.data);
    if (result === 'unconfigured') {
      return errorResult(503, 'CONTACT_DELIVERY_UNAVAILABLE', 'O envio está indisponível no momento. Use o e-mail como alternativa.');
    }

    return json(202, { message: 'Mensagem recebida. Retornarei em breve.' });
  } catch (error) {
    console.error('Falha ao entregar o contato', error instanceof Error ? error.message : 'erro desconhecido');
    return errorResult(502, 'CONTACT_DELIVERY_FAILED', 'Não foi possível enviar sua mensagem. Tente novamente ou use o e-mail.');
  }
};
