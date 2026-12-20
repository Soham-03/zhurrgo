"use client";

import { useState } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { quiz } from "@/lib/data";

export default function PestQuiz() {
  const [answers, setAnswers] = useState<(boolean | null)[]>(quiz.map(() => null));
  const done = answers.every((a) => a !== null);
  const yes = answers.filter(Boolean).length;

  const verdict =
    yes === 0
      ? { title: "You're probably in the clear.", body: "Keep up the hygiene. A quarterly check-up is still the easiest way to stay ahead.", level: 1 }
      : yes === 1
        ? { title: "Early signs. Act now, pay less.", body: "A single gel treatment usually handles a young infestation before it spreads.", level: 2 }
        : { title: "It's an established colony.", body: "Sprays won't reach the nest. Book a professional treatment with follow-up.", level: 3 };

  return (
    <div className="rounded-[28px] border border-beige-300 bg-beige-50 p-6 sm:p-8">
      <div className="space-y-3">
        {quiz.map((q, i) => (
          <div key={q} className="flex flex-col gap-3 rounded-2xl bg-beige-100 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex gap-3 text-sm font-medium text-forest-900">
              <span className="font-display text-lg leading-none text-brass">{i + 1}.</span> {q}
            </p>
            <div className="flex shrink-0 gap-2">
              {[true, false].map((v) => (
                <button
                  key={String(v)}
                  onClick={() => setAnswers((a) => a.map((x, j) => (j === i ? v : x)))}
                  className={`rounded-full px-5 py-1.5 text-sm font-semibold transition ${
                    answers[i] === v
                      ? "bg-forest-700 text-beige-50"
                      : "border border-beige-300 text-forest-800 hover:border-forest-600"
                  }`}
                >
                  {v ? "Yes" : "No"}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div
        className={`mt-5 overflow-hidden rounded-2xl transition-all duration-500 ${
          done ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-4 bg-forest-800 p-5 text-beige-100 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex gap-1">
              {[1, 2, 3].map((n) => (
                <span key={n} className={`h-1.5 w-8 rounded-full ${n <= verdict.level ? "bg-brass" : "bg-beige-100/15"}`} />
              ))}
            </div>
            <p className="font-display text-xl">{verdict.title}</p>
            <p className="mt-1 text-sm text-beige-200/70">{verdict.body}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              onClick={() => setAnswers(quiz.map(() => null))}
              className="grid h-11 w-11 place-items-center rounded-full border border-beige-100/20 hover:bg-beige-100/10"
              aria-label="Retake quiz"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <Link href="/#book" className="rounded-full bg-beige-100 px-5 py-3 text-sm font-semibold text-forest-900 hover:bg-brass-light">
              Book inspection
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
