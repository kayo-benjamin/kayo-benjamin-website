import { adapt } from './_lib/adapter';
import { projectsController } from '../src/server/controllers/portfolio-controller';

export default adapt.bind(null, projectsController);
