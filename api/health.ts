import { adapt } from './_lib/adapter';
import { healthController } from '../src/server/controllers/portfolio-controller';

export default adapt.bind(null, healthController);
