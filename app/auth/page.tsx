"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  ArrowLeft,
  CheckCircle2,
  RefreshCw,
  Edit3,
  Sparkles,
} from "lucide-react";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import { useRouter } from "next/navigation";
import api from "@/utils/api";

type AuthFormValues = {
  phone: string;
  otp: string;
};

export default function AuthPage() {
  const router = useRouter();

  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [timer, setTimer] = useState(120);
  const [canResend, setCanResend] = useState(false);

  const phoneInputRef = useRef<HTMLInputElement>(null);

  // مهم:
  // ref واقعی InputOTP
  const otpInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    resetField,
    formState: { errors, isSubmitting },
  } = useForm<AuthFormValues>({
    defaultValues: {
      phone: "",
      otp: "",
    },
    mode: "onChange",
  });

  const currentPhone = watch("phone");
  const currentOtp = watch("otp");

  // =========================================================
  // Auto Focus شماره موبایل
  // =========================================================

  useEffect(() => {
    const focusTimer = setTimeout(() => {
      phoneInputRef.current?.focus();
    }, 150);

    return () => clearTimeout(focusTimer);
  }, []);

  // =========================================================
  // Auto Focus OTP
  // =========================================================

  useEffect(() => {
    if (step !== "otp") return;

    // چون AnimatePresence و motion داریم،
    // کمی صبر می‌کنیم تا InputOTP واقعاً mount شود.
    const focusTimer = setTimeout(() => {
      otpInputRef.current?.focus();
    }, 350);

    return () => clearTimeout(focusTimer);
  }, [step]);

  // =========================================================
  // Timer OTP
  // =========================================================

  useEffect(() => {
    if (step !== "otp" || timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [step, timer]);

  useEffect(() => {
    if (timer === 0) {
      setCanResend(true);
    }
  }, [timer]);

  // =========================================================
  // ارسال شماره موبایل
  // =========================================================

  const onPhoneSubmit = async (data: AuthFormValues) => {
    try {
      await api.post("auth/send-otp", {
        phone: data.phone,
      });

      setStep("otp");
      setTimer(120);
      setCanResend(false);
    } catch (error) {
   
    }
  };

  // =========================================================
  // تایید OTP
  // =========================================================

  const onOtpSubmit = async (data: AuthFormValues) => {
    const res: ResType = await api.post("auth/verify-otp", {
      phone: data.phone,
      code: data.otp,
    });

    if (res.status < 300) {
      router.replace("/");
    }
  };

  // =========================================================
  // ارسال مجدد OTP
  // =========================================================

  const handleResendOtp = async () => {
    if (!canResend) return;

    try {
      await api.post("auth/send-otp", {
        phone: currentPhone,
      });

      setTimer(120);
      setCanResend(false);

      resetField("otp");

      // بعد از reset شدن InputOTP دوباره فوکوس می‌کنیم
      setTimeout(() => {
        otpInputRef.current?.focus();
      }, 150);
    } catch (error) {

    }
  };

  // =========================================================
  // برگشت برای ویرایش شماره
  // =========================================================

  const handleEditPhone = () => {
    setStep("phone");

    setTimeout(() => {
      phoneInputRef.current?.focus();
    }, 250);
  };

  // =========================================================
  // Register شماره موبایل
  // =========================================================

  const phoneRegister = register("phone", {
    required: "شماره موبایل الزامی است",
    pattern: {
      value: /^09[0-9]{9}$/,
      message: "شماره موبایل نامعتبر است",
    },
  });

  return (
    <main
      dir="rtl"
      className="
        relative flex min-h-screen w-full
        items-center justify-center
        overflow-hidden
        bg-slate-100/60
        p-4
        selection:bg-blue-600
        selection:text-white
        transition-colors
        duration-300
        dark:bg-[#090d16]
      "
    >
      {/* ================= Background Glow ================= */}

      <div
        className="
          pointer-events-none
          absolute
          -right-20
          -top-20
          h-[450px]
          w-[450px]
          rounded-full
          bg-blue-500/10
          blur-[140px]
          dark:bg-blue-600/15
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -bottom-20
          -left-20
          h-[450px]
          w-[450px]
          rounded-full
          bg-indigo-500/10
          blur-[140px]
          dark:bg-indigo-600/15
        "
      />

      {/* ================= Main Card ================= */}

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
          scale: 0.97,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          relative
          z-10
          w-full
          max-w-md
          overflow-hidden
          rounded-[28px]
          bg-white
          p-7
          shadow-[0_20px_70px_-25px_rgba(15,23,42,0.18)]
          sm:p-10
          dark:bg-[#101722]
          dark:shadow-[0_25px_80px_-25px_rgba(0,0,0,0.65)]
        "
      >
        {/* ================= Header ================= */}

        <div className="mb-8 flex flex-col items-center text-center">
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              delay: 0.1,
              duration: 0.35,
            }}
            className="
              mb-4
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-2xl
              bg-gradient-to-tr
              from-blue-600
              to-indigo-500
              text-white
              shadow-[0_10px_30px_-8px_rgba(37,99,235,0.55)]
            "
          >
            <Sparkles className="h-6 w-6" />
          </motion.div>

          <h1
            className="
              text-2xl
              font-black
              tracking-tight
              text-slate-900
              dark:text-white
            "
          >
            ورود به حساب کاربری
          </h1>

          <p
            className="
              mt-2
              text-xs
              font-medium
              text-slate-500
              dark:text-slate-400
            "
          >
            جهت دسترسی به پنل، شماره همراه خود را وارد کنید
          </p>
        </div>

        {/* ================= Steps ================= */}

        <AnimatePresence mode="wait">
          {step === "phone" ? (
            /* ================= PHONE STEP ================= */

            <motion.form
              key="step-phone"
              initial={{
                opacity: 0,
                x: 15,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: -15,
              }}
              transition={{
                duration: 0.25,
                ease: "easeOut",
              }}
              onSubmit={handleSubmit(onPhoneSubmit)}
              className="space-y-5"
            >
              {/* Phone Label */}

              <div className="space-y-2">
                <label
                  htmlFor="phone"
                  className="
                    mr-1
                    flex
                    items-center
                    gap-1.5
                    text-xs
                    font-semibold
                    text-slate-700
                    dark:text-slate-300
                  "
                >
                  <Phone
                    className="
                      h-3.5
                      w-3.5
                      text-blue-600
                      dark:text-blue-400
                    "
                  />

                  شماره موبایل
                </label>

                {/* Phone Input */}

                <div className="relative">
                  <input
                    id="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                    {...phoneRegister}
                    ref={(element) => {
                      phoneRegister.ref(element);
                      phoneInputRef.current = element;
                    }}
                    className="
                      h-14
                      w-full
                      rounded-2xl
                      border
                      border-slate-200/50
                      bg-slate-50/70
                      px-5
                      text-center
                      text-base
                      font-semibold
                      tracking-[0.18em]
                      text-slate-900
                      outline-none
                      placeholder:font-normal
                      placeholder:text-slate-400
                      placeholder:tracking-normal
                      shadow-[inset_0_1px_2px_rgba(15,23,42,0.02)]
                      transition-all
                      duration-200
                      hover:border-slate-300/60
                      hover:bg-slate-50
                      focus:border-blue-500/60
                      focus:bg-white
                      focus:shadow-[0_0_0_4px_rgba(59,130,246,0.08)]
                      dark:border-white/[0.055]
                      dark:bg-white/[0.035]
                      dark:text-white
                      dark:placeholder:text-slate-500
                      dark:hover:border-white/[0.09]
                      dark:hover:bg-white/[0.045]
                      dark:focus:border-blue-400/50
                      dark:focus:bg-white/[0.055]
                      dark:focus:shadow-[0_0_0_4px_rgba(59,130,246,0.10)]
                    "
                  />
                </div>

                {/* Error */}

                {errors.phone ? (
                  <motion.span
                    initial={{
                      opacity: 0,
                      y: -3,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    className="
                      block
                      px-1
                      text-[11px]
                      font-medium
                      text-rose-500
                      dark:text-rose-400
                    "
                  >
                    {errors.phone.message}
                  </motion.span>
                ) : (
                  <span
                    className="
                      block
                      px-1
                      text-[11px]
                      text-slate-400
                      dark:text-slate-500
                    "
                  >
                    کد یکبار مصرف ۵ رقمی برای شما ارسال خواهد شد.
                  </span>
                )}
              </div>

              {/* Submit */}

              <button
                type="submit"
                disabled={isSubmitting || !currentPhone}
                className="
                  group
                  flex
                  h-13
                  w-full
                  cursor-pointer
                  items-center
                  justify-center
                  gap-2
                  rounded-2xl
                  bg-gradient-to-r
                  from-blue-600
                  to-indigo-600
                  font-semibold
                  text-white
                  shadow-[0_8px_25px_-8px_rgba(37,99,235,0.55)]
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:shadow-[0_12px_30px_-8px_rgba(37,99,235,0.65)]
                  active:translate-y-0
                  active:scale-[0.99]
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                  disabled:hover:translate-y-0
                "
              >
                {isSubmitting ? (
                  <RefreshCw className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    <span>دریافت کد تایید</span>

                    <ArrowLeft
                      className="
                        h-4
                        w-4
                        transition-transform
                        duration-200
                        group-hover:-translate-x-1
                      "
                    />
                  </>
                )}
              </button>
            </motion.form>
          ) : (
            /* ================= OTP STEP ================= */

            <motion.form
              key="step-otp"
              initial={{
                opacity: 0,
                x: -15,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: 15,
              }}
              transition={{
                duration: 0.25,
                ease: "easeOut",
              }}
              onSubmit={handleSubmit(onOtpSubmit)}
              className="space-y-6"
            >
              {/* Phone Preview */}

              <div
                className="
                  flex
                  items-center
                  justify-between
                  rounded-2xl
                  bg-slate-50/70
                  px-4
                  py-3
                  text-xs
                  shadow-[inset_0_1px_2px_rgba(15,23,42,0.02)]
                  dark:bg-white/[0.035]
                "
              >
                <span className="text-slate-600 dark:text-slate-400">
                  ارسال کد به:

                  <span
                    dir="ltr"
                    className="
                      mr-2
                      font-bold
                      tracking-wider
                      text-slate-900
                      dark:text-white
                    "
                  >
                    {currentPhone}
                  </span>
                </span>

                <button
                  type="button"
                  onClick={handleEditPhone}
                  className="
                    flex
                    cursor-pointer
                    items-center
                    gap-1
                    font-semibold
                    text-blue-600
                    transition-all
                    hover:-translate-y-0.5
                    hover:text-blue-700
                    dark:text-blue-400
                    dark:hover:text-blue-300
                  "
                >
                  <Edit3 className="h-3.5 w-3.5" />

                  ویرایش
                </button>
              </div>

              {/* OTP */}

              <div
                className="
                  flex
                  flex-col
                  items-center
                  justify-center
                  space-y-3
                "
              >
                <label
                  className="
                    text-xs
                    font-semibold
                    text-slate-700
                    dark:text-slate-300
                  "
                >
                  کد ۵ رقمی را وارد کنید
                </label>

                <div dir="ltr">
                  <Controller
                    control={control}
                    name="otp"
                    rules={{
                      required: "کد تایید الزامی است",
                      minLength: {
                        value: 5,
                        message: "کد تایید ۵ رقم است",
                      },
                    }}
                    render={({ field }) => (
                      <InputOTP
                        ref={(element:any) => {
                          // ref مربوط به React Hook Form
                          field.ref(element);

                          // ref برای فوکوس دستی
                          otpInputRef.current = element;
                        }}
                        maxLength={5}
                        value={field.value}
                        onChange={field.onChange}
                        autoFocus={false}
                      >
                        <InputOTPGroup className="gap-2.5 sm:gap-3">
                          {[0, 1, 2, 3, 4].map((index) => (
                            <InputOTPSlot
                              key={index}
                              index={index}
                              className="
                                h-14
                                w-12
                                rounded-[17px]
                                border
                                border-slate-200/50
                                bg-slate-50/70
                                text-lg
                                font-bold
                                text-slate-900
                                shadow-[inset_0_1px_2px_rgba(15,23,42,0.02)]
                                transition-all
                                duration-200
                                hover:border-slate-300/60
                                hover:bg-slate-50
                                focus:border-blue-500/60
                                focus:bg-white
                                focus:shadow-[0_0_0_4px_rgba(59,130,246,0.08)]
                                dark:border-white/[0.055]
                                dark:bg-white/[0.035]
                                dark:text-white
                                dark:hover:border-white/[0.09]
                                dark:hover:bg-white/[0.045]
                                dark:focus:border-blue-400/50
                                dark:focus:bg-white/[0.055]
                                dark:focus:shadow-[0_0_0_4px_rgba(59,130,246,0.10)]
                                sm:h-14
                                sm:w-12
                              "
                            />
                          ))}
                        </InputOTPGroup>
                      </InputOTP>
                    )}
                  />
                </div>

                {errors.otp && (
                  <motion.span
                    initial={{
                      opacity: 0,
                      y: -3,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    className="
                      block
                      text-[11px]
                      font-medium
                      text-rose-500
                      dark:text-rose-400
                    "
                  >
                    {errors.otp.message}
                  </motion.span>
                )}
              </div>

              {/* Timer */}

              <div
                className="
                  text-center
                  text-xs
                  text-slate-500
                  dark:text-slate-400
                "
              >
                {!canResend ? (
                  <p>
                    ارسال مجدد تا{" "}
                    <span
                      dir="ltr"
                      className="
                        inline-block
                        font-mono
                        font-semibold
                        text-blue-600
                        dark:text-blue-400
                      "
                    >
                      {Math.floor(timer / 60)}:
                      {("0" + (timer % 60)).slice(-2)}
                    </span>{" "}
                    دیگر
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    className="
                      inline-flex
                      cursor-pointer
                      items-center
                      gap-1.5
                      font-semibold
                      text-blue-600
                      transition-all
                      hover:-translate-y-0.5
                      hover:text-blue-700
                      dark:text-blue-400
                      dark:hover:text-blue-300
                    "
                  >
                    <RefreshCw className="h-3.5 w-3.5" />

                    ارسال دوباره پیامک
                  </button>
                )}
              </div>

              {/* Verify Button */}

              <button
                type="submit"
                disabled={
                  isSubmitting ||
                  currentOtp?.length !== 5
                }
                className="
                  flex
                  h-13
                  w-full
                  cursor-pointer
                  items-center
                  justify-center
                  gap-2
                  rounded-2xl
                  bg-gradient-to-r
                  from-blue-600
                  to-indigo-600
                  font-semibold
                  text-white
                  shadow-[0_8px_25px_-8px_rgba(37,99,235,0.55)]
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:shadow-[0_12px_30px_-8px_rgba(37,99,235,0.65)]
                  active:translate-y-0
                  active:scale-[0.99]
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                {isSubmitting ? (
                  <RefreshCw className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4" />

                    <span>تایید و ورود</span>
                  </>
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Terms */}

        <p
          className="
            mt-8
            text-center
            text-[11px]
            font-medium
            text-slate-400
            dark:text-slate-500
          "
        >
          با ورود،{" "}
          <a
            href="#"
            className="
              text-blue-600
              hover:underline
              dark:text-blue-400
            "
          >
            شرایط استفاده
          </a>{" "}
          را می‌پذیرید.
        </p>
      </motion.div>
    </main>
  );
}