import useComponents from "@/shared/hooks/useComponents";
import {
  PcComponentsList,
  CurrentBuild,
  BuildSteps,
  CatalogFilters,
} from "@/shared/ui";
import type {
  Component,
  ComponentType,
  PcComponentsFilters,
} from "@/shared/types";
import { useRef, useState } from "react";

const buildingSteps: ComponentType[] = [
  "видеокарта",
  "процессор",
  "блок питания",
  "жёсткий диск",
  "оперативная память",
];

function ConstructorPage() {
  const { components } = useComponents();

  const currentBuildRef = useRef<HTMLDivElement>(null);

  const [currentComponents, setCurrentComponents] = useState<Component[]>([]);
  const [currentStep, setCurrentStep] = useState<ComponentType>(
    buildingSteps[0],
  );
  const [filters, setFilters] = useState({
    type: currentStep,
  } as PcComponentsFilters);

  const moveToTop = () => {
    if (currentBuildRef.current !== null) {
      currentBuildRef.current.scrollIntoView();
    }
  };

  const onStepChange = (step: ComponentType) => {
    moveToTop();
    setCurrentStep(step);
    setFilters((prev) => ({ ...prev, type: step }));
  };

  const onAddComponent = (c: Component) => {
    moveToTop();
    setCurrentComponents((prev) => {
      const existingIndex = prev.findIndex((comp) => comp.type === c.type);
      if (existingIndex !== -1) {
        const updated = [...prev];
        updated[existingIndex] = c;
        return updated;
      }
      return [...prev, c];
    });
  };

  const handleBuildClear = () => {
    setCurrentComponents([]);
  };

  const handleFiltersChange = (newFilters: PcComponentsFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  return (
    <div className="flex flex-col md:flex-row order-1 gap-8 p-4">
      <div className="flex-1">
        <CatalogFilters
          filters={filters}
          onFiltersChange={handleFiltersChange}
        />
      </div>
      <div className="flex-2 sm:order-2 order-3">
        {/* items */}
        <BuildSteps
          steps={buildingSteps}
          current={currentStep}
          onStepChange={onStepChange}
        />
        <div>
          <PcComponentsList
            components={components}
            onComponentAdd={onAddComponent}
            filters={filters}
          />
        </div>
      </div>
      {/* current config */}
      <div
        className="rounded-lg order-2 border border-border bg-bg-sec p-2 h-fit w-80"
        ref={currentBuildRef}
      >
        <h3 className="text-lg font-semibold text-tprimary">
          Текущая конфигурация
        </h3>
        <CurrentBuild
          components={currentComponents}
          onClear={() => handleBuildClear()}
        />
      </div>
    </div>
  );
}

export default ConstructorPage;
