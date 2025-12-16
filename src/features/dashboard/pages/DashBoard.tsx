import { TabsC } from "@/components/atoms/TabsC";
import { permissions, type PermissionKey } from "@/const/tabPermissions";
import { ChartLine, CircleDollarSign } from "lucide-react";
import { useState } from "react";
import { MetricCard } from "../components/molecules/MetricCard";
import InsightAndAlert from "../components/layouts/InsightAndAlert";
import { Separator } from "@/components/ui/separator";
const sampleData = {
    sellIn: [{ message: "SKU BC Breakfast", timestamp: "7th Sep, 7pm" }, { message: "SKU BC Breakfast", timestamp: "7th Sep, 7pm" }],
    sellOut: [{ message: "YTD IMS achivement", timestamp: "8th Sep, 8pm" }],
    inMarketSale: [{ message: "YTD IMS", timestamp: "9th Sep, 9pm" }]
}
export default function DashBoard() {
    const [activeMatricTab, setActiveMatricTab] = useState<PermissionKey>("sellIn");
    const [activeTab, setActiveTab] = useState("business_performance");
    const [liveData, setLiveData] = useState([{ message: "SKU BC Breakfast", timestamp: "7th Sep, 7pm" }, { message: "SKU BC Breakfast", timestamp: "7th Sep, 7pm" }]);
    function handleMatricTabChange(data: PermissionKey) {
        console.log(data);

        setActiveTab(permissions[data][0].key);
        setActiveMatricTab(data);
        setLiveData(sampleData[data])
    }

    return (
        <>
            <main className="p-3 space-y-6 max-w-7xl mx-auto">
                {/* Top Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    <MetricCard
                        title="Sell In (RNS)"
                        value="$1.8M"
                        delta="+12.3"
                        icon={<ChartLine size={42} color="#73A2D0" />}
                        isActive={activeMatricTab === "sellIn"}
                        onClick={() => handleMatricTabChange("sellIn")}
                    />
                    <MetricCard
                        title="In-Market Sales"
                        value="$1.3M"
                        delta="-12.3"
                        icon={<CircleDollarSign size={42} color="#73A2D0" />}
                        isActive={activeMatricTab === "inMarketSale"}
                        onClick={() => handleMatricTabChange("inMarketSale")}
                    />
                    {/* <MetricCard
                        title="Sell Out"
                        value="$1.9M"
                        delta="-12.3%"
                        deltaColor="text-red-500"
                        icon={<TrendingUp className="h-5 w-5 text-blue-600" />}
                        isActive={activeMatricTab === "sellOut"}
                        onClick={() => handleMatricTabChange("sellOut")}
                    /> */}
                </div>
                <span>Sample</span>
                <Separator
                    orientation="horizontal"
                    className="my-4 border-t border-[#BDBDBD] h-0"
                />

                {/* Tabs */}
                <div className="flex space-x-4 overflow-x-auto pb-2">
                    <TabsC key={activeMatricTab} defaultValue={activeTab} tabs={permissions[activeMatricTab]} onClick={(data) => setActiveTab(data.key)
                    } />
                </div>
                <div>
                    {
                        activeTab === "distributor_performance" && <div>Test 2</div>
                    }
                    {
                        activeTab === "business_performance" && <div>
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                <div className="bg-white rounded-2xl shadow p-6 lg:col-span-2 h-80">
                                    <p className="text-gray-700 font-semibold mb-2">RNS Trends</p>
                                    <div className="w-full h-full bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 text-sm">
                                        Line Chart Placeholder
                                    </div>
                                </div>

                                <div className="bg-white rounded-2xl shadow p-6 h-80">
                                    <p className="text-gray-700 font-semibold mb-2">Brand Contribution Matrix</p>
                                    <div className="w-full h-full bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 text-sm">
                                        Donut Chart Placeholder
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl shadow p-6">
                                <p className="text-gray-700 font-semibold mb-4">Brand-wise Revenue</p>
                                <div className="space-y-4">
                                    {[
                                        { name: 'Betty Crocker', val: '$18.6M', growth: '+33%', color: 'text-green-500' },
                                        { name: 'Bugles', val: '$12.1M', growth: '+23%', color: 'text-green-500' },
                                        { name: 'Haagen Dazs', val: '$2.6M', growth: '+3.5%', color: 'text-green-500' },
                                        { name: 'Pillsbury', val: '$1.9M', growth: '-0.1%', color: 'text-red-500' }
                                    ].map((b, i) => (
                                        <div key={i} className="flex justify-between items-center">
                                            <p className="font-medium text-gray-700">{b.name}</p>
                                            <div className="flex items-center space-x-4">
                                                <p className="text-gray-800 font-semibold">{b.val}</p>
                                                <p className={b.color}>{b.growth}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    }
                    {
                        activeTab === "insights_alerts" && <InsightAndAlert data={liveData} />
                    }

                </div>
            </main>
        </>
    )
}