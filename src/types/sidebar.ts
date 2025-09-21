// types/sidebar.ts
export interface SidebarMenuItem {
  id: string;
  label: string;
  href: string;
  icon: string;
  isActive?: boolean;
  children?: SidebarMenuItem[];
}

export interface SidebarSection {
  id: string;
  title?: string;
  items: SidebarMenuItem[];
  isHeader?: boolean;
}

export interface SidebarProps {
  mainPage: string;
  page: string;
  sections: SidebarSection[];
  brandInfo: {
    logo: string;
    title: string;
    href: string;
  };
}