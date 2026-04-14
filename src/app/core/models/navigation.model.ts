export interface AppNavigation {
  parent?: string;
  label: string;
  route: string | undefined;
  icon: string | undefined;
  group: AppNavigation[];
  group_icon: string | undefined;
  is_group_open: boolean;
  is_hidden?: boolean;
  standalone?: boolean;
  sub_label?: string;
  module?: string;
}  

export interface SidebarConfig {
  branding: {
    title: string;
    branch: string;
    icon: string;
    logo?: string;
  };
  layout: {
    collapsible: boolean;
    defaultCollapsed: boolean;
    showSearch: boolean;
    showUserMenu: boolean;
    mobileBreakpoint: number;
  };
  theme: {
    primaryColor: string;
    backgroundColor: string;
    textColor: string;
    hoverColor: string;
    activeColor: string;
    borderColor: string;
  };
  animations: {
    duration: number;
    easing: string;
  };
}