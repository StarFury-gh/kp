import type { ComponentType } from "@/shared/types";

import CPUIcon from "/icons/CPUIcon.svg";
import GPUIcon from "/icons/GPUIcon.svg";
import RAMIcon from "/icons/RAMIcon.svg";
import SSDIcon from "/icons/SSDIcon.svg";
import PowerUnitIcon from "/icons/PowerUnitIcon.svg";

interface NeededComponentProps {
  type: ComponentType;
  currentStep?: ComponentType;
  onClick?: (type: ComponentType) => void;
}

const iconMap: Record<ComponentType, string> = {
  процессор: CPUIcon,
  видеокарта: GPUIcon,
  "оперативная память": RAMIcon,
  "жёсткий диск": SSDIcon,
  "блок питания": PowerUnitIcon,
};

const labelMap: Record<ComponentType, string> = {
  процессор: "Процессор",
  видеокарта: "Видеокарта",
  "оперативная память": "Оперативная память",
  "жёсткий диск": "Жёсткий диск",
  "блок питания": "Блок питания",
};

function NeededComponent({
  type,
  currentStep,
  onClick,
}: NeededComponentProps) {
  const isActive = type === currentStep;
  return (
    <button
      type="button"
      onClick={() => onClick?.(type)}
      className={`flex w-full items-center gap-3 rounded-lg border py-2 px-3 text-left transition-colors ${
        isActive
          ? "border-primary bg-bg-sec"
          : "border-border bg-bg hover:border-primary/50 hover:bg-bg-sec"
      }`}
    >
      <div className="flex size-10 items-center justify-center rounded-md bg-bg-sec">
        <img src={iconMap[type]} alt={labelMap[type]} className="size-6" />
      </div>
      <div className="flex flex-1 flex-col items-start">
        <span
          className={`text-xs ${
            isActive ? "text-primary" : "text-tsecondary"
          }`}
        >
          {isActive ? "Выбирается" : "Этап"}
        </span>
        <span
          className={`text-sm font-medium ${
            isActive ? "text-tprimary" : "text-tsecondary"
          }`}
        >
          {labelMap[type]}
        </span>
      </div>
    </button>
  );
}

export default NeededComponent;
