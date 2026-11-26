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
  onClear?: () => void;
}

function CurrentBuild(props: CurrentBuildProps) {
  const addedTypes = new Set(props.components.map((c) => c.type.toLowerCase()));

  const missingComponents = neededComponents.filter(
    (nc) => !addedTypes.has(nc.toLowerCase() as ComponentType),
  );

  return (
    <div className="mt-2 flex flex-col h-fit gap-2 overflow-y-auto p-4">
      {props.components.length === 0 ? (
        <div className="flex flex-col gap-2">
          {neededComponents.map((mc) => (
            <NeededComponent key={mc} type={mc} />
          ))}
        </div>
      ) : (
        <>
          {missingComponents.length > 0 && (
            <div className="flex flex-col gap-2">
              {missingComponents.map((mc) => (
                <NeededComponent key={mc} type={mc} />
              ))}
            </div>
          )}

          {props.components.map((c) => (
            <CurrentBuildComponent key={c.id} component={c} />
          ))}
        </>
      )}

      <p className="text-tsecondary">
        Итоговая цена:{" "}
        {props.components.reduce((acc, item) => acc + item.price, 0)}₽
      </p>
      {props.components.length > 0 ? (
        <Button variant="danger" onClick={props.onClear}>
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
