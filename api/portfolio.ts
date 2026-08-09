import { adapt } from './_lib/adapter';
import { portfolioController } from '../src/server/controllers/portfolio-controller';

export default adapt.bind(null, portfolioController);
