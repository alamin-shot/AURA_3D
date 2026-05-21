"use client";

import { useState, useCallback } from "react";
import toast from "react-hot-toast";
import type { ContactFormData, ContactFormErrors } from "@/types";
import { isValidEmail } from "@/lib/utils";
import apiClient from "@/lib/axios/client";

const INITIAL_DATA: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

interface UseContactFormReturn {
  data: ContactFormData;
  errors: ContactFormErrors;
  isLoading: boolean;
  isSubmitted: boolean;
  handleChange: (field: keyof ContactFormData, value: string) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => Promise<void>;
  reset: () => void;
}

export function useContactForm(): UseContactFormReturn {
  const [data, setData] = useState<ContactFormData>(INITIAL_DATA);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = useCallback((form: ContactFormData): ContactFormErrors => {
    const errs: ContactFormErrors = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!isValidEmail(form.email)) errs.email = "Enter a valid email";
    if (!form.subject.trim()) errs.subject = "Subject is required";
    if (!form.message.trim()) errs.message = "Message is required";
    else if (form.message.length < 20)
      errs.message = "Message must be at least 20 characters";
    return errs;
  }, []);

  const handleChange = useCallback(
    (field: keyof ContactFormData, value: string) => {
      setData((prev) => ({ ...prev, [field]: value }));
      // Clear field error on change
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    },
    [],
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      const errs = validate(data);
      if (Object.keys(errs).length > 0) {
        setErrors(errs);
        toast.error("Please fix the errors above.");
        return;
      }

      setIsLoading(true);

      const toastId = toast.loading("Sending your message…");

      try {
        await apiClient.post("/api/contact", data);
        toast.success("Message sent! We'll be in touch soon.", { id: toastId });
        setIsSubmitted(true);
        setData(INITIAL_DATA);
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.";
        toast.error(message, { id: toastId });
      } finally {
        setIsLoading(false);
      }
    },
    [data, validate],
  );

  const reset = useCallback(() => {
    setData(INITIAL_DATA);
    setErrors({});
    setIsSubmitted(false);
  }, []);

  return {
    data,
    errors,
    isLoading,
    isSubmitted,
    handleChange,
    handleSubmit,
    reset,
  };
}
