import { formatLabel } from "../../shared/utils/formatLabel";
type StepCounterProps<T extends readonly string[]> = {
  currentStep: T[number];
  stepIndex: number;
  steps: T;
};

export default function StepCounter<T extends readonly string[]>({
  currentStep,
  stepIndex,
  steps,
}: StepCounterProps<T>) {
  return (
    <div className="mb-5 flex-col gap-1 flex justify-center items-center text-sm text-gray-600">
      {formatLabel(currentStep)}

      <div className="h-3 w-20 rounded-full border p-[0.5px]">
        <div
          className="h-full rounded-full bg-purple-600 transition-all"
          style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }}
        />
      </div>
    </div>
  );
}
