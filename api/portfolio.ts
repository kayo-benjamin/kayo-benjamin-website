import { adapt } from './_lib/adapter.js';
import { portfolioController } from '../src/server/controllers/portfolio-controller.js';

export default adapt.bind(null, portfolioController);
