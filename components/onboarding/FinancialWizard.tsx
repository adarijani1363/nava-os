"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ShieldCheck,
  Target,
  Wallet,
  TrendingUp,
  Sparkles,
} from "lucide-react";

type RiskLevel = "low" | "medium" | "high";

interface ProfileData {
  name: string;
  income: string;
  expenses: string;
  loans: string;
  capital: string;
  goal: string;
  riskLevel: RiskLevel;
}

const initialProfile: ProfileData = {
  name: "",
  income: "",
  expenses: "",
  loans: "",
  capital: "",
  goal: "",
  riskLevel: "medium",
};

const steps = [
  {
    id: "name",
    title: "اول با خودت شروع کنیم",
    question: "اسم کوچیکت چیه؟",
    description:
      "برای ساخت Financial DNA فقط یک اسم کوتاه لازم داریم.",
    type: "text",
    placeholder: "مثلاً علی",
    icon: Sparkles,
  },
  {
    id: "income",
    title: "درآمد ماهانه",
    question: "درآمد ماهانه‌ات حدوداً چقدره؟",
    description:
      "یک عدد تقریبی هم کاملاً کافی است.",
    type: "number",
    placeholder: "مثلاً 50000000",
    icon: TrendingUp,
  },
  {
    id: "expenses",
    title: "هزینه‌های ماهانه",
    question: "هزینه ثابت ماهانه‌ات چقدره؟",
    description:
      "هزینه‌های ضروری مثل خانه، غذا، قبض و اقساط را در نظر بگیر.",
    type: "number",
    placeholder: "مثلاً 20000000",
    icon: Wallet,
  },
  {
    id: "loans",
    title: "وام و بدهی",
    question: "وضعیت وام یا بدهی‌هات چطوره؟",
    description:
      "شدت بدهی را مشخص کن تا NAVA فشار مالی را بهتر ارزیابی کند.",
    type: "loan",
    placeholder: "",
    icon: ShieldCheck,
  },
  {
    id: "capital",
    title: "سرمایه فعلی",
    question: "چقدر سرمایه قابل مدیریت داری؟",
    description:
      "سرمایه‌ای که واقعاً برای مدیریت مالی در اختیار داری.",
    type: "number",
    placeholder: "مثلاً 200000000",
    icon: Wallet,
  },
  {
    id: "goal",
    title: "هدف مالی",
    question: "هدف اصلی تو چیست؟",
    description:
      "NAVA استراتژی پیشنهادی را با توجه به هدفت تنظیم می‌کند.",
    type: "goal",
    placeholder: "",
    icon: Target,
  },
  {
    id: "riskLevel",
    title: "ریسک‌پذیری",
    question: "چقدر ریسک را می‌توانی تحمل کنی؟",
    description:
      "انتخابت مستقیماً روی تصمیم‌های AI اثر می‌گذارد.",
    type: "risk",
    placeholder: "",
    icon: ShieldCheck,
  },
] as const;

const goals = [
  {
    value: "حفظ سرمایه",
    title: "حفظ سرمایه",
    description: "تمرکز روی امنیت و کاهش ریسک",
  },
  {
    value: "رشد سرمایه",
    title: "رشد سرمایه",
    description: "تمرکز روی افزایش ارزش دارایی",
  },
  {
    value: "درآمدزایی",
    title: "درآمدزایی",
    description: "تمرکز روی جریان درآمد مستمر",
  },
];

const riskOptions: {
  value: RiskLevel;
  title: string;
  description: string;
  color: string;
}[] = [
  {
    value: "low",
    title: "کم",
    description:
      "امنیت و ثبات برای من مهم‌تر است.",
    color: "green",
  },
  {
    value: "medium",
    title: "متوسط",
    description:
      "بین رشد و امنیت تعادل می‌خواهم.",
    color: "yellow",
  },
  {
    value: "high",
    title: "زیاد",
    description:
      "برای رشد بیشتر، نوسان را می‌پذیرم.",
    color: "red",
  },
];

const loanOptions = [
  {
    value: "ندارم",
    title: "بدون بدهی",
  },
  {
    value: "کم",
    title: "کم",
  },
  {
    value: "متوسط",
    title: "متوسط",
  },
  {
    value: "زیاد",
    title: "زیاد",
  },
];

export function FinancialWizard() {
  const router = useRouter();

  const [step, setStep] = useState(0);

  const [profile, setProfile] =
    useState<ProfileData>(initialProfile);

  const [completed, setCompleted] =
    useState(false);

  const currentStep = steps[step];

  const progress =
    ((step + 1) / steps.length) * 100;

  const updateValue = (value: string) => {
    setProfile((previous) => ({
      ...previous,
      [currentStep.id]: value,
    }));
  };

  const canContinue = () => {
    const value =
      profile[
        currentStep.id as keyof ProfileData
      ];

    if (typeof value !== "string") {
      return false;
    }

    return value.trim().length > 0;
  };

  const saveProfile = () => {
    const cleanProfile = {
      name: profile.name.trim(),

      income:
        Number(profile.income) || 0,

      expenses:
        Number(profile.expenses) || 0,

      loans:
        profile.loans.trim(),

      capital:
        Number(profile.capital) || 0,

      goal:
        profile.goal.trim(),

      riskLevel:
        profile.riskLevel,
    };

    localStorage.setItem(
      "nava-profile",
      JSON.stringify(cleanProfile)
    );

    localStorage.setItem(
      "nava-onboarding-complete",
      "true"
    );
  };
const next = () => {
  if (!canContinue()) {
    return;
  }

  if (step === steps.length - 1) {
    saveProfile();
    setCompleted(true);
    return;
  }

  setStep((previous) => previous + 1);
};
  const previous = () => {
    setStep((previous) =>
      Math.max(previous - 1, 0)
    );
  };

  const restart = () => {
    setProfile(initialProfile);
    setStep(0);
    setCompleted(false);

    localStorage.removeItem(
      "nava-onboarding-complete"
    );
  };

  const goToDashboard = () => {
    router.push("/dashboard");
  };

  const formatNumber = (value: string) => {
    if (!value) return "";

    const number =
      Number(value.replace(/,/g, ""));

    if (Number.isNaN(number)) {
      return value;
    }

    return new Intl.NumberFormat(
      "en-US"
    ).format(number);
  };

  if (completed) {
    return (
      <div className="w-full max-w-2xl">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.96,
            y: 20,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          className="relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-[#0E1627] p-8 shadow-2xl"
        >
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="relative">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
              <Check
                size={28}
                className="text-cyan-400"
              />
            </div>

            <p className="mt-6 text-xs uppercase tracking-[0.3em] text-cyan-400">
              FINANCIAL DNA CREATED
            </p>

            <h1 className="mt-3 text-3xl font-bold">
              آماده‌ای،{" "}
              {profile.name || "دوست من"}.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-foreground/60">
              اطلاعات مالی تو ذخیره شد و NAVA
              از این پروفایل برای شخصی‌سازی
              تحلیل ریسک و تصمیم‌های مالی استفاده
              خواهد کرد.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-foreground/40">
                  هدف
                </p>

                <p className="mt-2 text-sm font-semibold">
                  {profile.goal}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-foreground/40">
                  ریسک
                </p>

                <p className="mt-2 text-sm font-semibold">
                  {
                    riskOptions.find(
                      (item) =>
                        item.value ===
                        profile.riskLevel
                    )?.title
                  }
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-foreground/40">
                  سرمایه
                </p>

                <p className="mt-2 text-sm font-semibold">
                  {formatNumber(
                    profile.capital
                  )}
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-5">
              <div className="flex items-center gap-3">
                <Sparkles
                  size={18}
                  className="text-cyan-400"
                />

                <p className="text-sm font-semibold">
                  NAVA AI آماده تحلیل است
                </p>
              </div>

              <p className="mt-2 text-xs leading-6 text-foreground/50">
                حالا تصمیم‌های AI بر اساس
                شرایط مالی، هدف و سطح ریسک
                شخصی‌سازی می‌شوند.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={goToDashboard}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                ورود به داشبورد NAVA
                <ArrowRight size={17} />
              </button>

              <button
                onClick={restart}
                className="rounded-xl border border-white/10 px-5 py-3 text-sm transition hover:bg-white/5"
              >
                ویرایش Financial DNA
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0E1627] p-6 shadow-2xl sm:p-8">
        <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative">
          {/* Header */}

          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-400">
                NAVA FINANCIAL DNA
              </p>

              <h1 className="mt-3 text-2xl font-bold sm:text-3xl">
                ساخت پروفایل مالی
              </h1>

              <p className="mt-2 text-sm text-foreground/50">
                چند سؤال کوتاه برای شخصی‌سازی
                تصمیم‌های NAVA
              </p>
            </div>

            <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 sm:flex">
              <Sparkles
                size={20}
                className="text-cyan-400"
              />
            </div>
          </div>

          {/* Progress */}

          <div className="mt-8">
            <div className="flex items-center justify-between text-xs">
              <span className="text-foreground/40">
                Financial DNA
              </span>

              <span className="text-cyan-400">
                {String(step + 1).padStart(
                  2,
                  "0"
                )}{" "}
                /{" "}
                {String(steps.length).padStart(
                  2,
                  "0"
                )}
              </span>
            </div>

            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/5">
              <motion.div
                animate={{
                  width: `${progress}%`,
                }}
                transition={{
                  duration: 0.35,
                }}
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
              />
            </div>
          </div>

          {/* Step */}

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.id}
              initial={{
                opacity: 0,
                x: 25,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: -25,
              }}
              transition={{
                duration: 0.25,
              }}
              className="mt-10"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10">
                  <currentStep.icon
                    size={19}
                    className="text-cyan-400"
                  />
                </div>

                <div>
                  <p className="text-xs text-foreground/40">
                    {currentStep.title}
                  </p>

                  <h2 className="mt-1 text-xl font-semibold">
                    {currentStep.question}
                  </h2>
                </div>
              </div>

              <p className="mt-4 text-sm leading-6 text-foreground/50">
                {currentStep.description}
              </p>

              {/* Text / Number */}

              {(currentStep.type === "text" ||
                currentStep.type === "number") && (
                <input
                  type={currentStep.type}
                  value={
                    profile[
                      currentStep.id as keyof ProfileData
                    ]
                  }
                  onChange={(event) =>
                    updateValue(
                      event.target.value
                    )
                  }
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      next();
                    }
                  }}
                  placeholder={
                    currentStep.placeholder
                  }
                  className="mt-6 w-full rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm outline-none transition placeholder:text-foreground/25 focus:border-cyan-400/40 focus:bg-white/[0.06]"
                />
              )}

              {/* Loan */}

              {currentStep.type === "loan" && (
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {loanOptions.map(
                    (option) => {
                      const selected =
                        profile.loans ===
                        option.value;

                      return (
                        <button
                          type="button"
                          key={
                            option.value
                          }
                          onClick={() =>
                            updateValue(
                              option.value
                            )
                          }
                          className={`rounded-2xl border p-4 text-right transition ${
                            selected
                              ? "border-cyan-400/50 bg-cyan-400/10"
                              : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold">
                              {
                                option.title
                              }
                            </span>

                            {selected && (
                              <Check
                                size={17}
                                className="text-cyan-400"
                              />
                            )}
                          </div>
                        </button>
                      );
                    }
                  )}
                </div>
              )}

              {/* Goal */}

              {currentStep.type === "goal" && (
                <div className="mt-6 grid gap-3">
                  {goals.map((goal) => {
                    const selected =
                      profile.goal ===
                      goal.value;

                    return (
                      <button
                        type="button"
                        key={
                          goal.value
                        }
                        onClick={() =>
                          updateValue(
                            goal.value
                          )
                        }
                        className={`rounded-2xl border p-5 text-right transition ${
                          selected
                            ? "border-cyan-400/50 bg-cyan-400/10"
                            : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <p className="text-sm font-semibold">
                              {
                                goal.title
                              }
                            </p>

                            <p className="mt-1 text-xs leading-5 text-foreground/40">
                              {
                                goal.description
                              }
                            </p>
                          </div>

                          {selected && (
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-400/10">
                              <Check
                                size={17}
                                className="text-cyan-400"
                              />
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Risk */}

              {currentStep.type === "risk" && (
                <div className="mt-6 grid gap-3">
                  {riskOptions.map(
                    (risk) => {
                      const selected =
                        profile.riskLevel ===
                        risk.value;

                      const colorClass =
                        risk.color === "green"
                          ? "text-green-400"
                          : risk.color === "yellow"
                            ? "text-yellow-400"
                            : "text-red-400";

                      return (
                        <button
                          type="button"
                          key={
                            risk.value
                          }
                          onClick={() =>
                            setProfile(
                              (previous) => ({
                                ...previous,
                                riskLevel:
                                  risk.value,
                              })
                            )
                          }
                          className={`rounded-2xl border p-5 text-right transition ${
                            selected
                              ? "border-cyan-400/50 bg-cyan-400/10"
                              : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p
                                className={`text-sm font-semibold ${colorClass}`}
                              >
                                {
                                  risk.title
                                }
                              </p>

                              <p className="mt-1 text-xs leading-5 text-foreground/40">
                                {
                                  risk.description
                                }
                              </p>
                            </div>

                            {selected && (
                              <Check
                                size={18}
                                className="text-cyan-400"
                              />
                            )}
                          </div>
                        </button>
                      );
                    }
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}

          <div className="mt-10 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={previous}
              disabled={step === 0}
              className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-20"
            >
              <ArrowLeft size={16} />
              قبلی
            </button>

            <button
              type="button"
              onClick={next}
              disabled={!canContinue()}
              className="flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-30"
            >
              {step === steps.length - 1
                ? "ساخت Financial DNA"
                : "ادامه"}

              {step === steps.length - 1 ? (
                <Check size={17} />
              ) : (
                <ArrowRight size={17} />
              )}
            </button>
          </div>

          <p className="mt-6 text-center text-[11px] text-foreground/30">
            اطلاعات فقط برای شخصی‌سازی
            تحلیل NAVA استفاده می‌شود.
          </p>
        </div>
      </div>
    </div>
  );
}