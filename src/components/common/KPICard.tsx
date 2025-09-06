import type { ReactNode } from "react";

interface KPICardProps {
  title: string;
  value: string | number;
  icon: string;
  bgColor?: string;
  className?: string;
  children?: ReactNode;
}

const KPICard = ({
  title,
  value,
  icon,
  bgColor = "bg-yellow-200",
  className = "",
  children,
}: KPICardProps) => {
  return (
    <div
      className={`bg-white rounded-lg border border-[#E3E3E3] p-3 rounded-[20px]`}
    >
      <div className="flex items-center justify-between mb-4">
        {children || (
          <div className={`p-2 rounded-[12px] ${bgColor} ${className}`}>
            <img src={icon} alt="white logo icon" />
            {/* <Icon size={36} className={`${iconColor} ${iconFill}`} /> */}
          </div>
        )}
      </div>
      <div className="mb-2">
        <p className="text-sm text-[#707070] ">{title}</p>
        <p className="text-[20px] font-bold">{value}</p>
      </div>
    </div>
  );
};

export default KPICard;
