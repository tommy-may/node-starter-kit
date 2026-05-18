import './config/env';

import { env } from '@/config/env';

// eslint-disable-next-line no-console
console.log(`Started ${env.NODE_ENV} project: hello!`.replace(/production\s/, ''));
