import InsightCard from "../molecules/InsightCard";

interface InsightItem {
  message: string;
  timestamp: string;
}

interface InsightAndAlertProps {
  data: InsightItem[];
}

export default function InsightAndAlert({ data }: InsightAndAlertProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start auto-rows-min">
      
      {/* Left Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {data.map((dat: InsightItem, i: number) => (
          <InsightCard
            key={i}
            message={dat.message}
            timestamp={dat.timestamp}
          />
        ))}
      </div>

      {/* Right Section */}
      <div className="p-4 bg-gray-100 rounded">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugit nobis,
        nam ducimus reprehenderit corporis cumque quaerat blanditiis incidunt,
        enim maiores a fuga, temporibus exercitationem. Libero obcaecati illo
        placeat laboriosam cum.
      </div>

    </div>
  );
}
