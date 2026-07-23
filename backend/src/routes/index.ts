import { Router } from 'express';
import { onboardingRoute } from './onboarding.route.js';
import { usersRoute } from './users.route.js';

export const apiRouter = Router();

apiRouter.use('/onboarding', onboardingRoute);
apiRouter.use('/users', usersRoute);
