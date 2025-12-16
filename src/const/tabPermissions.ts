
export const permissions = {
    sellIn: [
        // { key: "insights_alerts", label: "Insights & Alerts" },
        { key: "business_performance", label: "Business Performance" },
        { key: "order_fulfillment", label: "Order Fulfillment" },
        { key: "demand_forecasting", label: "Demand Forecasting" },
        { key: "distributor_performance", label: "Distributor Performance" },
    ],

    sellOut: [
    // { key: "insights_alerts", label: "Insights & Alerts" },
    { key: "business_performance", label: "Business Performance" },
    { key: "trade_promotion", label: "Trade Promotion" },
    ],

    inMarketSale: [
        // { key: "insights_alerts", label: "Insights & Alerts" },
        { key: "business_performance", label: "Business Performance" },
        { key: "order_fulfillment", label: "Order Fulfillment" },
        { key: "trade_promotion", label: "Trade Promotion" },
    ],
} as const;

export type PermissionKey = keyof typeof permissions;

