"use client";

import { submitConvocationForm } from "@/actions/submitConvocationForm";
import { useRecaptcha } from "@/lib/useRecaptcha";
import { startTransition, useActionState, useState } from "react";
import RecaptchaProvider from "@/components/recaptcha/RecaptchaProvider";

const initialState = {
  success: false,
  message: "",
  errors: {
    name: [] as string[],
    email: [] as string[],
    phone: [] as string[],
  },
};

export default function ConvocationContactForm() {
  return (
    <RecaptchaProvider>
      <ConvocationContactFormContent />
    </RecaptchaProvider>
  );
}

function ConvocationContactFormContent() {
  const [state, formAction, isPending] = useActionState(
    submitConvocationForm,
    initialState,
  );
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
      const token = await getToken("convocation_contact_form");
      formData.set("recaptchaToken", token);
    } catch {
      setCaptchaError("Captcha failed to load. Please refresh and try again.");
      return;
    }

    startTransition(() => formAction(formData));
  }

  return (
    <>
      <div className="contact_form_wrap">
        <form onSubmit={handleSubmit}>
          <h3 className="form_title">Submit Your Request</h3>

          <div className="form_group">
            <input type="text" placeholder="Name*" name="name" />
            {state.errors?.name && <span className="field_error">{state.errors.name[0]}</span>}
          </div>

          <div className="form_group">
            <input type="email" placeholder="Email Address*" name="email" />
            {state.errors?.email && <span className="field_error">{state.errors.email[0]}</span>}
          </div>

          <div className="form_group">
            <input type="text" placeholder="Telephone Number*" name="phone" />
            {state.errors?.phone && <span className="field_error">{state.errors.phone[0]}</span>}
          </div>

          <div className="form_group">
            <input type="text" placeholder="Course Interested in" name="course" />
          </div>

          <div className="form_group">
            <textarea rows={3} placeholder="How can we help?" name="query"></textarea>
          </div>

          {/* <div className="not_robo">
            <figure>
              <img src="images/robo.svg" alt="" />
            </figure>
          </div> */}

          <button type="submit" disabled={!ready || isPending}>
            {isPending ? "Submitting..." : "Submit"}
          </button>

            {captchaError && (
              <p role="alert" className="error_msg">{captchaError}</p>
            )}

            {state.message && (
                <p role={state.success ? "status" : "alert"} className={state.success ? "success_msg" : "error_msg"}>
                    {state.message}
                </p>
            )}
        </form>
      </div>

      {/* <form action={formAction} onSubmit={handleSubmit}>
                <div className="container">
                    <div className="conf_topsec">
                        <div className="comfrm_grid">
                            <div className="comfrm_col">
                                <div className="form_group">
                                    <label htmlFor="organization_name">
                                        Company/Agency/Organization/Institute Name<sup>*</sup>
                                    </label>
                                    <input type="text" id="organization_name" className="form-control"
                                        name="organization_name"
                                        placeholder="Company/Agency/Organization/Institute Name" />
                                    {state.errors?.organization_name && <span className="field_error">{state.errors.organization_name[0]}</span>}
                                </div>
                            </div>

                            <div className="comfrm_col">
                                <div className="form_group">
                                    <label htmlFor="organizationWorking">
                                        Organization Working<sup>*</sup>
                                    </label>
                                    <input type="text" id="organizationWorking" className="form-control"
                                        name="organization_working"
                                        placeholder="Organization Working" />
                                    {state.errors?.organization_working && <span className="field_error">{state.errors.organization_working[0]}</span>}
                                </div>
                            </div>

                            <div className="comfrm_col">
                                <div className="form_group">
                                    <label htmlFor="emailId"> Email ID<sup>*</sup> </label>
                                    <input type="email" id="emailId" name="email" className="form-control" placeholder="Email ID" />
                                    {state.errors?.email && <span className="field_error">{state.errors.email[0]}</span>}
                                </div>
                            </div>

                            <div className="comfrm_col">
                                <div className="form_group">
                                    <label htmlFor="mobileNo"> Mobile No<sup>*</sup> </label>
                                    <input type="tel" id="mobileNo" name="mobile" className="form-control" placeholder="Mobile No" />
                                    {state.errors?.mobile && <span className="field_error">{state.errors.mobile[0]}</span>}
                                </div>
                            </div>

                            <div className="comfrm_col">
                                <div className="form_group">
                                    <label htmlFor="contactPersonName"> Contact Person Name<sup>*</sup> </label>
                                    <input type="text" id="contactPersonName" className="form-control"
                                        name="contact_person_name"
                                        placeholder="Contact Person Name" />
                                    {state.errors?.contact_person_name && <span className="field_error">{state.errors.contact_person_name[0]}</span>}
                                </div>
                            </div>

                            <div className="comfrm_col">
                                <div className="form_group">
                                    <label htmlFor="gstin"> GSTIN </label>
                                    <input type="text" id="gstin" name="gstin" className="form-control" placeholder="GSTIN" />
                                </div>
                            </div>

                            <div className="comfrm_col">
                                <div className="form_group">
                                    <label htmlFor="address"> Address </label>
                                    <input type="text" id="address" name="address" className="form-control" placeholder="Address" />
                                </div>
                            </div>

                            <div className="comfrm_col">
                                <div className="form_group">
                                    <label htmlFor="city"> City </label>
                                    <input type="text" id="city" name="city" className="form-control" placeholder="City" />
                                </div>
                            </div>

                            <div className="comfrm_col">
                                <div className="form_group">
                                    <label htmlFor="state">Select State</label>
                                    <select id="state" name="state" className="form-control">
                                        <option value="0">Select State</option>
                                        <option value="33">Andaman and Nicobar Islands</option>
                                        <option value="20">Andhra Pradesh </option>
                                        <option value="27">Arunachal Pradesh</option>
                                        <option value="28">Assam</option>
                                        <option value="17">Bihar</option>
                                        <option value="34">Chandigarh</option>
                                        <option value="13">Chattisgarh </option>
                                        <option value="35">Dadra and Nagar Haveli</option>
                                        <option value="36">Daman and Diu</option>
                                        <option value="9">Delhi</option>
                                        <option value="21">Goa </option>
                                        <option value="7">Gujarat </option>
                                        <option value="8">Haryana </option>
                                        <option value="14">Himachal Pradesh </option>
                                        <option value="10">Jammu &amp; Kashmir</option>
                                        <option value="18">Jharkhand</option>
                                        <option value="47">Kathmandu</option>
                                        <option value="29">Kerala</option>
                                        <option value="37">Lakshadweep</option>
                                        <option value="2">Madhya Pradesh</option>
                                        <option value="11">Maharashtra </option>
                                        <option value="24">Mizoram</option>
                                        <option value="25">Nagaland</option>
                                        <option value="16">Orissa</option>
                                        <option value="39">Puducherry</option>
                                        <option value="3">Punjab</option>
                                        <option value="1">Rajasthan</option>
                                        <option value="31">Sikkim</option>
                                        <option value="15">Tamil Nadu</option>
                                        <option value="32">Tripura</option>
                                        <option value="4">Uttar Pradesh </option>
                                        <option value="12">Uttarakhand</option>
                                        <option value="6">West Bengal </option>

                                    </select>
                                </div>
                            </div>

                            <div className="comfrm_col">
                                <div className="form_group">
                                    <label htmlFor="country"> Country </label>
                                    <input type="text" id="country" name="country" className="form-control" placeholder="Country" />
                                </div>
                            </div>
                            
                        </div>
                        <button type="submit" disabled={!ready || isPending}>
                            {isPending ? "Submitting..." : "Submit"}
                        </button>
                        {state.message && (
                            <p role={state.success ? "status" : "alert"} className={state.success ? "success_msg" : "field_error"}>
                                {state.message}
                            </p>
                        )}
                    </div>
                </div>
            </form> */}
    </>
  );
}
