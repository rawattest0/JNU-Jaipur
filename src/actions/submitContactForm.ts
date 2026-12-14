"use server"
import apiFetch from "@/lib/api"
import { redirect } from "next/navigation"
import { verifyRecaptcha } from "@/lib/verifyRecaptcha"
import { API_URL } from "@/config/config"


type ContactFormState = {
    success: boolean
    message: string
    errors?: Record<string, string[]>
}

export async function submitContactForm(prevState:ContactFormState, formData:FormData){
    const captchaToken = String(formData.get("recaptchaToken") ?? "").trim();

    if (!captchaToken || !(await verifyRecaptcha(captchaToken, "contact_form"))) {
        return {
            success: false,
            message: "Captcha verification failed. Please try again.",
            errors: { captcha: ["Please complete the captcha"] },
        };
    }

    const payload = {
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        course: formData.get("course"),
        message: formData.get("query"),
    }

    const response = await fetch(`${API_URL}contact-form`, {
        method:"POST",
        headers: { "Accept": "application/json", "Content-Type":"application/json" },
        body:JSON.stringify(payload)
    })

    const data = await response.json()

    if(!response.ok || data?.success == false){
        return {
            success:false,
            message:data?.message ?? 'Validation failed',
            errors: data?.errors ?? {},
        }
    }

    redirect('/thank-you')

    // return {success:true, message: "Thanks! We'll get back to you soon."}
}