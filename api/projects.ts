import { adapt } from './_lib/adapter.js';
import { projectsController } from '../src/server/controllers/portfolio-controller.js';

export default adapt.bind(null, projectsController);
