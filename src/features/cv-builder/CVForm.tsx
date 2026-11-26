import { useForm} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { TCvSchema } from "./cvSchema";
import { cvSchema } from "./cvSchema";
import { useLocalStorage } from "../../shared/hooks/useLocalStorage";
import PersonalInfo from "./PersonalInfo";
import StepCounter from "./StepCounter";
import Career from "./Career";
import SkillsAndLanguages from "./SkillsAndLanguages";

export default function CVForm() {
  
const stepFields = {
  personalInfo: ["name", "careerTitle", "age", "email", "linkedin", "address"],
  career: ["careerSummary", "experience", "education"],
  skillsAndLanguages: ["skills", "languages"],
} as const

    const steps = ["personalInfo", "career", "skillsAndLanguages"] as const;
    
    type Step = (typeof  steps)[number];

    const [currentStep, setCurrentStep] =
    useLocalStorage<Step>("currentStep", "personalInfo");

    const stepIndex = steps.indexOf(currentStep);
    const isLastStep = stepIndex + 1 === steps.length;
    const isFirstStep = stepIndex === 0;
    const {
      register,
      handleSubmit,
      reset,
      getFieldState,
      trigger,
      control,
      formState: {errors,isSubmitting}
    } = useForm<TCvSchema>({
      resolver: zodResolver(cvSchema),
        defaultValues: {
          experience: [{
            jobTitle: "",
            company: "",
            location: "",
            timePeriod: "",
            description: "",
          }],
          education: [{
            qualification: "",
            institution: "",
            location: "",
            timePeriod: "",
            details: "",
          }],
          skills: [{ skill: "", proficiency: "" }],
          languages: [{ language: "", proficiency: "" }],
        },
    })

  async function onSubmit(data: TCvSchema) {
    await new Promise<void>((resolve) => {setTimeout(resolve,1000)})
    console.log(data);
    reset()
  }


  return (
    <div className="min-h-screen flex flex-col p-10 pt-20 justify-center items-center">
      <StepCounter steps={steps} stepIndex={stepIndex} currentStep={currentStep} />
      <div className="flex flex-col gap-5 w-full max-w-xl" >
        <form
          className="flex flex-col gap-5"
          onSubmit={handleSubmit(onSubmit)}
        >
          {currentStep === 'personalInfo' && (
            <PersonalInfo errors={errors} register={register} />
          )}
          {currentStep === 'career' && (
            <Career 
            control={control}
            getFieldState={getFieldState} 
            errors={errors} 
            register={register}/>
          )}
          {currentStep === 'skillsAndLanguages' && (
            <SkillsAndLanguages 
            control={control}
            getFieldState={getFieldState}
            register={register}/>
          )}

          <div className="flex mt-2 w-full">
            {!isFirstStep  && (
              <button
                type="button"
                onClick={() => setCurrentStep(steps[stepIndex - 1])}
                className="h-12! button"
              >
                Back
              </button>
            )}
              <button
                type="button"
                onClick={async() => {
                  const isValid = await trigger(stepFields[currentStep]);

                  if (!isValid) {
                    return;
                  }

                  if (isLastStep) {
                    await handleSubmit(onSubmit)();
                  } else {
                    setCurrentStep(steps[stepIndex + 1]);
                  }

                }}
                className={`${isSubmitting ? "bg-gray-400!" : ""} h-12! ml-auto button`}
              >
                {isLastStep ? isSubmitting ? "Loading..." : "Save" : 'Next'  }
              </button>
          </div>
        </form>

      </div>
    </div>
  );
}
