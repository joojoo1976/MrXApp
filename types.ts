
export enum UnitType {
  METRIC = 'METRIC',
  IMPERIAL = 'IMPERIAL'
}

export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  weight: number;
  height: number;
}

export interface NavItem {
  label: string;
  path: string;
  icon: string;
}
