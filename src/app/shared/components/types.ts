// ============================================
// Shared Component Interfaces & Types
// ============================================

export interface ColumnDef {
  field: string;
  header: string;
  type?: 'text' | 'date' | 'currency' | 'badge' | 'boolean' | 'time';
  sortable?: boolean;
  width?: string;
}

export interface ActionDef {
  label: string;
  icon: string;
  severity?:
    | 'primary'
    | 'secondary'
    | 'success'
    | 'info'
    | 'warn'
    | 'help'
    | 'danger'
    | 'contrast';
  tooltip?: string;
}

export interface Breadcrumb {
  label: string;
  route?: string;
  icon?: string;
}

export interface RowActionEvent {
  action: string;
  data: any;
}
