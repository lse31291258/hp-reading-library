"use client";
import { useState } from "react";
import { sortingQuestions, sortingResults } from "@/data/pages";

export default function SortingForm() {
  const [name, setName] = useState("");
  const [answers, setAnswers] = useState<(number | null)[]>(sortingQuestions.map(() => null));
  const [result, setResult] = useState<number | null>(null);
  const done = name.trim() !== "" && answers.every((a) => a !== null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const score = [0, 0, 0, 0];
    answers.forEach((a) => a !== null && score[a]++);
    setResult(score.indexOf(Math.max(...score)));
  };

  if (result !== null) {
    const r = sortingResults[result];
    return (
      <div className="rounded-3xl p-10 text-center text-white" style={{ background: r.color }}>
        <p>{name}, you belong to…</p>
        <h2 className="mt-3 font-display text-4xl font-bold">{r.name}</h2>
        <p className="mt-3 text-white/80">{r.text}</p>
        <button type="button" onClick={() => { setResult(null); setAnswers(answers.map(() => null)); }} className="mt-8 rounded-full bg-white px-6 py-2 font-bold text-ink">
          다시 하기
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-10">
      <fieldset>
        <legend className="mb-3 text-lg font-bold">Your name</legend>
        <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border border-line px-4 py-3" placeholder="이름 (영어로)" />
      </fieldset>
      {sortingQuestions.map((q, qi) => (
        <fieldset key={qi}>
          <legend className="mb-3 text-lg font-bold">Q{qi + 1}. {q.q}</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {q.options.map((o, oi) => (
              <label key={oi} className={`cursor-pointer rounded-lg border px-4 py-3 ${answers[qi] === oi ? "border-gold bg-gold-light" : "border-line"}`}>
                <input
                  type="radio"
                  name={`q${qi}`}
                  className="sr-only"
                  checked={answers[qi] === oi}
                  onChange={() => setAnswers(answers.map((a, k) => (k === qi ? oi : a)))}
                />
                {o}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <button type="submit" disabled={!done} className="w-full rounded-full bg-night py-4 font-display font-bold text-gold disabled:opacity-40">
        See my result
      </button>
    </form>
  );
}
