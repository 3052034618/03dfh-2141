import { useState } from 'react';
import { X } from 'lucide-react';
import type { Question } from '@/types';

interface AnswerModalProps {
  open: boolean;
  questions: Question[];
  carName: string;
  onClose: () => void;
  onSubmit: (answers: string[]) => void;
}

export function AnswerModal({ open, questions, carName, onClose, onSubmit }: AnswerModalProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  if (!open) return null;

  const current = questions[step];
  const isLast = step === questions.length - 1;

  const handleSelect = (opt: string) => {
    const newAnswers = [...answers, opt];
    if (isLast) {
      onSubmit(newAnswers);
      setStep(0);
      setAnswers([]);
    } else {
      setAnswers(newAnswers);
      setStep(step + 1);
    }
  };

  const handleClose = () => {
    setStep(0);
    setAnswers([]);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-[fadeIn_0.3s_ease]">
      <div className="relative w-full max-w-md bg-gradient-to-br from-[#1a0f2e] to-[#2d1050] rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500" />
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-colors z-10"
        >
          <X size={16} />
        </button>

        <div className="p-6 md:p-8">
          <div className="mb-2 text-xs text-pink-300 font-medium">🚗 {carName}</div>
          <div className="mb-6">
            <div className="flex gap-1.5 mb-4">
              {questions.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                    i <= step ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-white/10'
                  }`}
                />
              ))}
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
              问题 {step + 1} / {questions.length}
            </h3>
            <p className="text-white/70">{current.text}</p>
          </div>

          <div className="space-y-2.5">
            {current.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleSelect(opt)}
                className="w-full text-left p-4 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-gradient-to-r hover:from-purple-600/30 hover:to-pink-600/30 hover:border-pink-400/40 hover:-translate-y-0.5 transition-all duration-200 group"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-xs font-bold mr-2 group-hover:bg-pink-500/40 transition-colors">
                  {String.fromCharCode(65 + i)}
                </span>
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
