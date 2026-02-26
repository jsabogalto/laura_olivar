"use client";
import { useEffect, useState } from "react";
import ProgressBar from "@/components/ui/ProgressBar"

const validators = {
  required: (value) => {
    value === undefined || value === null || value === "" ? "Required" : "";
  },
  email: (value) => (/\S+@\S+\.\S+/.test(value) ? "" : "Invalid email"),
  minLen: (len) => (value) =>
    value && value.length >= len ? "" : `Must be at least ${len} characters`,
};

const MultiStepForm = () => {
  const totalStep = 3;
  const [step, setStep] = useState(0);
  const [data, setData] = useState(
    () => JSON.parse(localStorage.getItem("msf-data")) || "{}",
  );
  const [error, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    localStorage.setItem("msf-data", JSON.stringify(data));
  }, [data]);

  const handleChange = (key, value) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const validateStep = (s = step) => {
    const e = {};

    if (s === 0) {
      e.fullName = validators.required(data.fullName);
      e.email = validators.required(data.email) || validators.email(data.email);
    }
    if (s === 1) {
      e.username =
        validators.required(data.username) ||
        validators.minLen(3)(data.username);
    }
    if (s === 2) {
      e.plan = validators.required(data.plan);
    }

    setErrors(e);
    return Object.values(e).every((v) => v === "");
  };

  const next = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(s + 1, totalStep - 1));
  };

  const back = () => {
    setStep((s) => Math.max(s - 1, 0));
  };

  const submit = async () => {
    if (!validateStep(step)) return;
    setSubmitting(true);
    try {
      await new Promise((res) => setTimeout(res, 2000));
      console.log("succesfull");
      setComplete(true);
      localStorage.removeItem("msf-data");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setData({});
    setStep(0);
    localStorage.removeItem("msf-data");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-3xl border rounded-xl"> 
        <div className="card shadow-xl">
            <div className="card-body p-6 md:p-10">
                {/* header */}
                <div>
                    <h2 className="inline-block text-sm font-medium text-coral tracking-wider uppercase mb-4">Programar sesion terapeutica</h2>
                </div>
                {/* heder  */}
                {/* progress bar */}
                <ProgressBar step={step}/>

            </div>
        </div>
      </div>
    </div>
  );
};

export default MultiStepForm;
