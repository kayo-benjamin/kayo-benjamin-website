import { adapt } from './_lib/adapter';
import { repositoriesController } from '../src/server/controllers/portfolio-controller';

export default adapt.bind(null, repositoriesController);
