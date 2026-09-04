import { CanActivateFn } from '@angular/router';

export const publicGuard: CanActivateFn = () => {
    // Public routes are always accessible without authentication.
    // Kept for backward compatibility; no longer blocks unauthenticated users.
    return true;
};
