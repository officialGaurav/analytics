import {
    Tabs,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";
import type { CustomTabsProps } from "../types";

export function TabsC({
    tabs,
    defaultValue,
    className,
    onClick
}: CustomTabsProps) {
    return (
        <Tabs defaultValue={defaultValue || tabs[0].key} className={className}>
            <TabsList>
                {tabs.map((tab) => (
                    <TabsTrigger key={tab.key} value={tab.key} onClick={() => onClick?.(tab)}
                        className="
                            cursor-pointer
                            data-[state=active]:bg-[#0273C5] 
                            data-[state=active]:text-white 
                            data-[state=active]:shadow 
                            px-5 py-2 rounded-full
                            text-xs
                        ">
                        {tab.label}
                    </TabsTrigger>
                ))}
            </TabsList>
        </Tabs>
    );
}
