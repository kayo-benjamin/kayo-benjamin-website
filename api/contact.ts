import { adapt } from './_lib/adapter.js';
import { contactController } from '../src/server/controllers/contact-controller.js';

export default adapt.bind(null, contactController);
