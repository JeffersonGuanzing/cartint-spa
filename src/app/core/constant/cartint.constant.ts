import { AppNavigation, SidebarConfig } from "../models/navigation.model";

export const AUTH_MARKER = 'cartintAuthMarker';

export const EXCLUDED_AUTH_PATTERNS = [
  /^\/public(\/.*)?$/, // Matches /public and all subpaths
  /^\/other-public-route/,
  /^\/register/,
  /^\/book/
];

export const SYSTEM_ROLES = {
  ORG: 'ct',
  BRANCH_SUFFIX: 'tally-tf',
  SUPER_ADMIN: 'super-admin',
  BASE_ADMIN: 'base-admin-tf'
};

export const SYSTEM_MODULES = {
  DASHBOARD: 'dashboard',
};

export const SETTINGS_NAVIGATION: AppNavigation[] = [
  {
    label: 'Dark Mode',
    route: '',
    icon: 'pi pi-moon',
    group: [],
    group_icon: '',
    is_group_open: false
  },
  {
    label: 'Settings',
    route: '/settings',
    icon: 'pi pi-cog',
    group: [],
    group_icon: '',
    is_group_open: false
  },
  {
    label: 'Sign Out',
    route: '/sign-out',
    icon: 'pi pi-sign-out',
    group: [],
    group_icon: '',
    is_group_open: false
  }
];

export const APP_NAVIGATION: AppNavigation[] = [
  {
    label: 'Dashboard',
    route: '/dashboard',
    icon: 'pi pi-desktop',
    group_icon: 'pi pi-desktop',
    group: [],
    is_group_open: false,
    module: SYSTEM_MODULES.DASHBOARD
  }
];

export const DEFAULT_SIDEBAR_CONFIG: SidebarConfig = {
  branding: {
    title: 'Tally',
    branch: 'TimeFree Innovations Inc.',
    icon: 'pi pi-chart-bar'
  },
  layout: {
    collapsible: true,
    defaultCollapsed: false,
    showSearch: true,
    showUserMenu: true,
    mobileBreakpoint: 768
  },
  theme: {
    primaryColor: 'blue',
    backgroundColor: 'white',
    textColor: 'gray-700',
    hoverColor: 'gray-100',
    activeColor: 'blue-50',
    borderColor: 'gray-200'
  },
  animations: {
    duration: 300,
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
  }
};
