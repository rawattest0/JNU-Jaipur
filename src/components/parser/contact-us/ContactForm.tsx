"use client"

import { submitContactForm } from "@/actions/submitContactForm";
import { useRecaptcha } from "@/lib/useRecaptcha";
import RecaptchaProvider from "@/components/recaptcha/RecaptchaProvider";
import { startTransition, useActionState, useState } from "react";

const initialState = {success:false, message:"", errors:{
    name: [] as string[],
    email: [] as string[],
    phone: [] as string[],
    captcha: [] as string[],
} };

export default function ContactForm() {
    return (
        <RecaptchaProvider>
            <ContactFormContent />
        </RecaptchaProvider>
    );
}

function ContactFormContent() {
    const [state, formAction, isPending] = useActionState(submitContactForm, initialState);
    const [captchaError, setCaptchaError] = useState("");
    const { getToken, ready } = useRecaptcha();

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setCaptchaError("");

        if (!ready) {
            setCaptchaError("Captcha is still loading. Please try again in a moment.");
            return;
        }

        const formData = new FormData(e.currentTarget);

        try {
            const token = await getToken("contact_form");
            formData.set("recaptchaToken", token);
        } catch {
            setCaptchaError("Captcha failed to load. Please refresh and try again.");
            return;
        }

        startTransition(() => formAction(formData));
    }

    return (
        <form onSubmit={handleSubmit}>
            <h3>Submit Your Request</h3>

            <div className="form-group">
                <input type="text" name="name" placeholder="Name" />
                {state.errors?.name && <span className="field_error">{state.errors.name[0]}</span>}
            </div>

            <div className="form-group">
                <input type="email" name="email" placeholder="Email Address" />
                {state.errors?.email && <span className="field_error">{state.errors.email[0]}</span>}
            </div>
            
            <div className="form-group">
                <input type="text" name="phone" placeholder="Telephone Number" />
                {state.errors?.phone && <span className="field_error">{state.errors.phone[0]}</span>}
            </div>
            
            <div className="form-group">
                <input type="text" name="course" placeholder="Course Interested in" />
            </div>
            
            <div className="form-group">
                <textarea name="query" rows={3} placeholder="How can we help?" />
            </div>

            <button type="submit" disabled={!ready || isPending}>
                {isPending ? "Submitting..." : "Submit"}
            </button>
            {captchaError && <span className="field_error">{captchaError}</span>}
            {state.message && (
                <p role={state.success ? "status" : "alert"} className={state.success ? "success_msg" : "error_msg"}>
                    {state.message}
                </p>
            )}
        </form>
    )
}