import type {
  Control,
  FieldPath,
  UseFormGetFieldState,
  UseFormRegister,
} from "react-hook-form";
import { useFieldArray } from "react-hook-form";

import type { TCvSchema } from "./cvSchema";
import { arrayFieldNames } from "./schemaFields";
import { formatLabel } from "../../shared/utils/formatLabel";
import AdviceWrapper from "./AdviceWrapper";

type ArrayField = keyof typeof arrayFieldNames;

type InputFieldsProps = {
  arrayField: ArrayField;
  register: UseFormRegister<TCvSchema>;
  getFieldState: UseFormGetFieldState<TCvSchema>;
  control: Control<TCvSchema>;
};

export default function InputFields({
  arrayField,
  register,
  getFieldState,
  control,
}: InputFieldsProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: arrayField,
  });

  const names = arrayFieldNames[arrayField];

  function appendEmptyRow() {
    if (arrayField === "experience") {
      append({
        jobTitle: "",
        company: "",
        location: "",
        timePeriod: "",
        description: "",
      });
    } else if (arrayField === "education") {
      append({
        qualification: "",
        institution: "",
        location: "",
        timePeriod: "",
        details: "",
      });
    } else if (arrayField === "skills") {
      append({ skill: "", proficiency: "" });
    } else {
      append({ language: "", proficiency: "" });
    }
  }

  return (
    <>
      <div className="text-xl font-extrabold">
        {formatLabel(arrayField)}
      </div>
      <AdviceWrapper field={arrayField} />

      {fields.map((field, index) => (
        <div key={field.id} className="flex flex-col gap-3">
          {names.map((name) => {
            const fieldName =
              `${arrayField}.${index}.${name}` as FieldPath<TCvSchema>;
            const { error } = getFieldState(fieldName);

            return (
              <div key={fieldName} className="flex flex-col gap-1">
                <input
                  {...register(fieldName)}
                  placeholder={formatLabel(name)}
                  className="p-5 h-12 text-xl rounded-xl shadow shadow-purple-600 w-full"
                />

                {error && (
                  <p className="text-red-600 mt-1">
                    {String(error.message)}
                  </p>
                )}
              </div>
            );
          })}

          {fields.length > 1 && (
            <button
              type="button"
              className="button"
              onClick={() => remove(index)}
            >
              Remove
            </button>
          )}
        </div>
      ))}

      <button
        type="button"
        className="button w-52!"
        onClick={appendEmptyRow}
      >
        Add {formatLabel(arrayField)}
      </button>
    </>
  );
}
