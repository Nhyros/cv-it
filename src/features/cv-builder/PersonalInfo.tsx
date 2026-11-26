import type { TCvSchema } from "./cvSchema";
import type { UseFormRegister,FieldErrors} from "react-hook-form";
import AdviceWrapper from "./AdviceWrapper";
import { schemaFields } from "./schemaFields";
import { formatLabel } from "../../shared/utils/formatLabel";

export default function PersonalInfo({
  register,
  errors,
}: {
  register: UseFormRegister<TCvSchema>;
  errors: FieldErrors<TCvSchema>;
}) {
  return (
    <>
      {schemaFields.personalInfo.map((field) => (
        <div key={field} className="flex flex-col gap-1">
          {field === "linkedin" && 
          <AdviceWrapper
           field={field} />}

          <input
            type={field === "age" ? "number" : "text"}
            {...(field === "age"
              ? register("age", {
                  setValueAs: (value) => (value === "" ? 0 : Number(value)),
                })
              :register(field, {
                  setValueAs: (value) => (value === "" ? '' : value),
                }))}
              
            placeholder={
              field === "address"
                ? "Address (e.g., country, state, city, street)"
                : 
                field === "linkedin" ?
                 "LinkedIn profile URL (e.g., linkedin.com/in/janedoe)" 
                 : formatLabel(field)
            }            
            className="p-5 h-12 text-xl rounded-xl shadow shadow-purple-600 w-full"
          />

          {errors[field] && (
            <p className="text-red-600 mt-1">
              {String(errors[field].message)}
            </p>
          )}
        </div>
      ))}
    </>
  );
}