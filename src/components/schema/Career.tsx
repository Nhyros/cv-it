import type { TCvSchema } from "../../types";
import type {
  Control,
  FieldErrors,
  UseFormGetFieldState,
  UseFormRegister,
} from "react-hook-form";
import InputFields from "./InputFields";
import AdviceWrapper from "./AdviceWrapper";

export default function Career({
  register,
  getFieldState,
  errors,
  control

}: {
  register: UseFormRegister<TCvSchema>;
  getFieldState: UseFormGetFieldState<TCvSchema>;
  errors: FieldErrors<TCvSchema>;
  control: Control<TCvSchema>;


}) {  
  return (
    <>
      <InputFields
        arrayField="experience"
        control={control}
        getFieldState={getFieldState}
        register={register}
      />

      <InputFields
        arrayField="education"
        control={control}
        getFieldState={getFieldState}
        register={register}
      />

      <div className="flex flex-col gap-1">
        <div className="text-xl font-extrabold">Career Summary</div>
        <AdviceWrapper field="careerSummary" />
        <textarea
          {...register("careerSummary")}
          placeholder="Career Summary"
          className="p-5 h-22 text-xl rounded-xl shadow shadow-purple-600 w-full"
        />
        {errors.careerSummary && (
          <p className="text-red-600 mt-1">
            {errors.careerSummary.message}
          </p>
        )}
      </div>
    </>
 );
}