import { useId } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItemProps {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}

export function FaqItem({ question, answer, open, onToggle }: FaqItemProps) {
  const id = useId();
  return (
    <div className="faq-item" data-open={open}>
      <h4>
        <button
          id={id + "-question"}
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id + "-answer"}
          className="faq-question focus-ring"
        >
          <span>{question}</span>
          <span className="faq-chevron" aria-hidden="true"><ChevronDown size={17} strokeWidth={1.8}/></span>
        </button>
      </h4>
      <div
        id={id + "-answer"}
        role="region"
        aria-labelledby={id + "-question"}
        aria-hidden={!open}
        className="faq-answer"
      >
        <div><p>{answer}</p></div>
      </div>
    </div>
  );
}
