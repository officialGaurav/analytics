export interface MetricTabCardProps {
  title: string;
  value: string;
  delta?: string;
  deltaColor?: string;
  icon?: React.ReactNode;
  isActive?: boolean;
  onClick?: () => void;
}

export type StyleProps = {
  className?: string;
  contentClassName?: string;
  iconWrapperClassName?: string;
  activeStyles?: string;
  inactiveStyles?: string;
};


export interface TabItem {
  key: string;
  label: string;
}

export interface CustomTabsProps {
  tabs: ReadonlyArray<TabItem>;
  defaultValue?: string;
  className?: string;
  onClick?: (tab: TabItem) => void;
}

export type permission = { sellIn: TabItem[]; sellOut: TabItem[]; inMarketSale: TabItem[] }