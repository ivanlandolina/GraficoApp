export type Tab = 'dashboard' | 'ricerca' | 'mappa' | 'imposta';

export type NavProps = {
  navigate: (screen: string, params?: any) => void;
  goBack: () => void;
  activeTab: Tab;
  onTabPress: (tab: Tab) => void;
};
