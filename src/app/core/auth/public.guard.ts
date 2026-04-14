import { CanActivateFn } from '@angular/router';
import { EXCLUDED_AUTH_PATTERNS } from '../constant/cartint.constant';

export const publicGuard: CanActivateFn = (route, state) => {
    return EXCLUDED_AUTH_PATTERNS.some((pattern) => pattern.test(state.url));
};
