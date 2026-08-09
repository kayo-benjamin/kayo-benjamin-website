import { adapt } from './_lib/adapter';
import { contactController } from '../src/server/controllers/contact-controller';

export default adapt.bind(null, contactController);
