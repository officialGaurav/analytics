import { Button } from "@/components/ui/button";
import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import { Trash2 } from "lucide-react";

interface InsightCardProps {
    message: string,
    timestamp: string;
    onExplore?: () => void;
    onDelete?: () => void;
}
export default function InsightCard({
    message,
    timestamp,
}: InsightCardProps) {
    return (
        <Card className="w-full p-4 rounded-xl shadow-xs border-0">
            <CardHeader className="flex flex-row justify-between items-start p-0">
                <p className="text-sm text-gray-700 leading-relaxed">{message} Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sit eius deserunt accusantium quidem, nam nisi consequatur quaerat non officia sint voluptates sunt aliquid est, ut esse? Itaque asperiores tempora quo.</p>
                <Trash2 className="h-5 w-5 text-gray-400 cursor-pointer" />
            </CardHeader>
            <CardFooter className="flex justify-between items-center px-0 mt-4">
                <Button variant="outline" className="text-sm bg-transparent px-4">Explore with Nova</Button>
                <span className="text-xs text-gray-500">{timestamp}</span>
            </CardFooter>
        </Card>
    )
}