"use client";

import { useEffect, useState } from "react";
import { siteContent } from "@/content/siteContent";

function CodeReveal({ code }: { code: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-4 border-t border-[#14566B]/10 pt-3">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between rounded-xl bg-[#FAF8F5] px-3 py-2 text-left text-xs font-bold text-[#14566B] transition hover:bg-[#14566B]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14566B]"
      >
        <span>{siteContent.tryIt.codeToggleLabel}</span>
        <span aria-hidden="true">{open ? "▲" : "▼"}</span>
      </button>
      {open && (
        <pre className="mt-2 overflow-x-auto rounded-xl bg-[#14566B] p-3 font-mono text-xs leading-relaxed text-[#FAF8F5]">
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}

function NumberGuessingGame() {
  const { title, badge, description, codeSnippet } = siteContent.tryIt.games.guessing;
  const [secret, setSecret] = useState(14);
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState("Pick a number from 1 to 20.");
  const [attempts, setAttempts] = useState(0);

  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(guess);
    if (!Number.isInteger(num) || num < 1 || num > 20) {
      setFeedback("Please enter a whole number between 1 and 20.");
      return;
    }
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    if (num === secret) {
      setFeedback(`You got it in ${nextAttempts} ${nextAttempts === 1 ? "try" : "tries"}!`);
    } else if (num < secret) {
      setFeedback("Too low — try a higher number!");
    } else {
      setFeedback("Too high — try a lower number!");
    }
  };

  const handleReset = () => {
    setSecret(Math.floor(Math.random() * 20) + 1);
    setGuess("");
    setAttempts(0);
    setFeedback("New secret number picked! Guess 1 to 20.");
  };

  return (
    <div className="flex flex-col justify-between rounded-3xl border-2 border-[#14566B]/15 bg-white p-5 shadow-sm">
      <div>
        <span className="inline-block rounded-full bg-[#F6C343]/30 px-3 py-1 text-xs font-bold text-[#14566B]">
          {badge}
        </span>
        <h3 className="mt-3 text-xl font-bold text-[#14566B]">{title}</h3>
        <p className="mt-1 text-sm text-[#475569]">{description}</p>

        <form onSubmit={handleGuess} className="mt-4 flex gap-2">
          <label htmlFor="guess-input" className="sr-only">
            Enter a number between 1 and 20
          </label>
          <input
            id="guess-input"
            type="number"
            min={1}
            max={20}
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="1–20"
            className="w-24 rounded-xl border-2 border-[#14566B]/20 bg-[#FAF8F5] px-3 py-2 text-sm font-bold text-[#14566B] focus:border-[#14566B] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-xl bg-[#14566B] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#0E3F4F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14566B]"
          >
            Guess
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-xl border border-[#14566B]/20 px-3 py-2 text-xs font-bold text-[#14566B] transition hover:bg-[#14566B]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14566B]"
          >
            New
          </button>
        </form>

        <p className="mt-3 min-h-[1.5rem] text-sm font-semibold text-[#F26B5B]" aria-live="polite">
          {feedback}
        </p>
      </div>

      <CodeReveal code={codeSnippet} />
    </div>
  );
}

function MiniQuizGame() {
  const { title, badge, description, questions, codeSnippet } = siteContent.tryIt.games.quiz;
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const q = questions[current];

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === q.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (current + 1 < questions.length) {
      setCurrent((c) => c + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  };

  return (
    <div className="flex flex-col justify-between rounded-3xl border-2 border-[#14566B]/15 bg-white p-5 shadow-sm">
      <div>
        <span className="inline-block rounded-full bg-[#14566B]/10 px-3 py-1 text-xs font-bold text-[#14566B]">
          {badge}
        </span>
        <h3 className="mt-3 text-xl font-bold text-[#14566B]">{title}</h3>
        <p className="mt-1 text-sm text-[#475569]">{description}</p>

        {!finished ? (
          <div className="mt-4">
            <p className="text-xs font-bold uppercase tracking-wide text-[#475569]">
              Question {current + 1} of {questions.length}
            </p>
            <p className="mt-1 text-sm font-bold text-[#1E293B]">{q.question}</p>
            <div className="mt-3 flex flex-col gap-2">
              {q.options.map((opt, idx) => {
                const isChosen = selected === idx;
                const isCorrect = idx === q.correctIndex;
                let btnStyle =
                  "border-[#14566B]/20 bg-[#FAF8F5] text-[#14566B] hover:bg-[#14566B]/10";
                if (selected !== null) {
                  if (isCorrect) {
                    btnStyle = "border-[#14566B] bg-[#14566B] text-white";
                  } else if (isChosen) {
                    btnStyle = "border-[#F26B5B] bg-[#F26B5B] text-white";
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    disabled={selected !== null}
                    className={`rounded-xl border-2 px-3 py-2 text-left text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14566B] ${btnStyle}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {selected !== null && (
              <button
                type="button"
                onClick={handleNext}
                className="mt-3 rounded-xl bg-[#F26B5B] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#D95344] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14566B]"
              >
                {current + 1 < questions.length ? "Next Question" : "See Score"}
              </button>
            )}
          </div>
        ) : (
          <div className="mt-4 rounded-2xl bg-[#FAF8F5] p-4 text-center">
            <p className="text-lg font-bold text-[#14566B]">
              Score: {score} / {questions.length}
            </p>
            <button
              type="button"
              onClick={handleRestart}
              className="mt-3 rounded-xl bg-[#14566B] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#0E3F4F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14566B]"
            >
              Play Again
            </button>
          </div>
        )}
      </div>

      <CodeReveal code={codeSnippet} />
    </div>
  );
}

function ClickerGame() {
  const { title, badge, description, codeSnippet } = siteContent.tryIt.games.clicker;
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!active || timeLeft <= 0) return;
    const timer = setTimeout(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setActive(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearTimeout(timer);
  }, [active, timeLeft]);

  const handleStarClick = () => {
    if (!active && timeLeft === 10) {
      setActive(true);
      setScore(1);
      return;
    }
    if (active && timeLeft > 0) {
      setScore((s) => s + 1);
    }
  };

  const handleReset = () => {
    setActive(false);
    setTimeLeft(10);
    setScore(0);
  };

  return (
    <div className="flex flex-col justify-between rounded-3xl border-2 border-[#14566B]/15 bg-white p-5 shadow-sm">
      <div>
        <span className="inline-block rounded-full bg-[#F26B5B]/15 px-3 py-1 text-xs font-bold text-[#D95344]">
          {badge}
        </span>
        <h3 className="mt-3 text-xl font-bold text-[#14566B]">{title}</h3>
        <p className="mt-1 text-sm text-[#475569]">{description}</p>

        <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#FAF8F5] px-4 py-2.5 text-sm font-bold text-[#14566B]">
          <span>Score: {score}</span>
          <span>Time: {timeLeft}s</span>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={handleStarClick}
            disabled={timeLeft === 0}
            className="flex-1 rounded-2xl bg-[#F6C343] px-4 py-3 text-base font-bold text-[#14566B] shadow-sm transition active:scale-95 hover:bg-[#E0AD2B] disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14566B]"
          >
            {timeLeft === 0 ? "Time's up!" : "★ Click Star!"}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-2xl border border-[#14566B]/20 px-3 py-3 text-xs font-bold text-[#14566B] transition hover:bg-[#14566B]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14566B]"
          >
            Reset
          </button>
        </div>
      </div>

      <CodeReveal code={codeSnippet} />
    </div>
  );
}

export function TryItGames() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <NumberGuessingGame />
      <MiniQuizGame />
      <ClickerGame />
    </div>
  );
}
