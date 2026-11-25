import type { TCvSchema } from "../../types";
import type {
  Control,
  UseFormGetFieldState,
  UseFormRegister,
} from "react-hook-form";
import InputFields from "./InputFields";

export default function SkillsAndLanguages({
  register,
  getFieldState,
  control,
}: {
  register: UseFormRegister<TCvSchema>;
  getFieldState: UseFormGetFieldState<TCvSchema>;
  control: Control<TCvSchema>;
}) {
  return (
    <>
      <InputFields
        arrayField="skills"
        control={control}
        getFieldState={getFieldState}
        register={register}
      />
      <InputFields
        arrayField="languages"
        control={control}
        getFieldState={getFieldState}
        register={register}
      />
    </>
  );
}