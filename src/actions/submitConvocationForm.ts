"use server";

import { API_URL } from "@/config/config";
import { verifyRecaptcha } from "@/lib/verifyRecaptcha";
import { redirect } from "next/navigation";

type FormState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

type ConvocationApiResponse = {
  success?: boolean;
  message?: string;
  errors?: Record<string, string[]>;
};

const str = (v: FormDataEntryValue | null) => String(v ?? "").trim();

export async function submitConvocationForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  
  const token = str(formData.get("recaptchaToken"));
  if (!token || !(await verifyRecaptcha(token, "convocation_contact_form"))) {
    return {
      success: false,
      message: "Captcha verification failed. Please try again.",
      errors: { captcha: ["Captcha verification failed"] },
    };
  }

  const payload = new FormData();
  for(const key of ["name", "email", "phone", "course", "query"]){
    payload.append(key, str(formData.get(key)))
  }

  // const payload = {
  //   name: str(formData.get("name")),
  //   email: str(formData.get("email")),
  //   phone: str(formData.get("phone")),
  //   course: str(formData.get("course")),
  //   query: str(formData.get("query")),
  // };

  let response: Response;
  let data: ConvocationApiResponse;

  try{
    response = await fetch(`${API_URL}convocation-contact-form`, {
      method: "POST",
      body: payload,
      headers: { "Accept": "application/json" },
      cache: "no-store",
    });

    data = await response.json() as ConvocationApiResponse;
  }catch(e){
    console.error("Convocation form request failed:", e);
    return { success: false, message: "Something went wrong. Please try again.", errors: {} };
  }
  

  if (!response.ok || data?.success === false) {
    return {
      success: false,
      message: data?.message ?? "Form Submission failed",
      errors: data?.errors ?? {},
    };
  }

  redirect("/thank-you");
}