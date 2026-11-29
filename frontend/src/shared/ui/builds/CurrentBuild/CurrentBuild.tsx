import type { Component, ComponentType } from "@/shared/types";
import { Button } from "@shared/ui";
import CurrentBuildComponent from "../CurrentBuildComponent";
import NeededComponent from "../NeededComponent";

const neededComponents: ComponentType[] = [
  "процессор",
  "блок питания",
  "видеокарта",
  "жёсткий диск",
  "оперативная память",
];

interface CurrentBuildProps {
  components: Component[];
  currentStep?: ComponentType;
  onClear?: () => void;
  onComponentClick?: (type: ComponentType) => void;
}

function CurrentBuild({
  components,
  currentStep,
  onClear,
  onComponentClick,
}: CurrentBuildProps) {
  const addedTypes = new Set(components.map((c) => c.type.toLowerCase()));

  const missingComponents = neededComponents.filter(
    (nc) => !addedTypes.has(nc.toLowerCase() as ComponentType),
  );

  return (
    <div className="mt-2 flex flex-col h-fit gap-2 overflow-y-auto p-4">
      {components.length === 0 ? (
        <div className="flex flex-col gap-2">
          {neededComponents.map((mc) => (
            <NeededComponent
              key={mc}
              type={mc}
              currentStep={currentStep}
              onClick={onComponentClick}
            />
          ))}
        </div>
      ) : (
        <>
          {missingComponents.length > 0 && (
            <div className="flex flex-col gap-2">
              {missingComponents.map((mc) => (
                <NeededComponent
                  key={mc}
                  type={mc}
                  currentStep={currentStep}
                  onClick={onComponentClick}
                />
              ))}
            </div>
          )}

          {components.map((c) => (
            <CurrentBuildComponent key={c.id} component={c} />
          ))}
        </>
      )}

      <p className="text-tsecondary">
        Итоговая цена:{" "}
        {components.reduce((acc, item) => acc + item.price, 0)}₽
      </p>
      {components.length > 0 ? (
        <Button variant="danger" onClick={onClear}>
          Очистить
        </Button>
      ) : null}
      {missingComponents.length === 0 ? (
        <div className="flex flex-row justify-between gap-3">
          <Button className="flex-1">Сохранить</Button>
          <Button className="flex-1" variant="secondary">
            Экспорт
          </Button>
        </div>
      ) : null}
    </div>
  );
}

export default CurrentBuild;
