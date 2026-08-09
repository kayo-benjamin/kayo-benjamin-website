import { adapt } from './_lib/adapter.js';
import { repositoriesController } from '../src/server/controllers/portfolio-controller.js';

export default adapt.bind(null, repositoriesController);
