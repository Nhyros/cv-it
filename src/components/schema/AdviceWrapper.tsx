import { advices } from "../../data/advices";

export default function AdviceWrapper(
{field}: { field: keyof typeof advices})
  {
  const questionAdvice = advices[field];

  const [before, after] = questionAdvice.advice.split(questionAdvice.highlightedPart);

  return (
    <div className="text-lg text-gray-500">
      {before}
      <span className="text-green-500">{questionAdvice.highlightedPart}</span>
      {after}
    </div>
);}
