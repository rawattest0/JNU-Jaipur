import Image from "next/image";
import ContactForm from "./ContactForm";
import { getValue } from "@/lib/getValue";

export default async function ContactInfo() {
  const [contactImage, campus, toll, phone, mail] = await Promise.all([
    getValue("contact_image"),
    getValue("campus_address"),
    getValue("toll"),
    getValue("phone"),
    getValue("mail"),
  ]);

  return (
    <section className="contact_sec leadership_detail_section">
      <div className="container">
        <div className="contact_grid">
          <div className="contact_left">
            {contactImage?.image && (
              <div className="contact_image">
                <Image
                  src={contactImage.image}
                  alt="contact image"
                  width={600}
                  height={374}
                  loading="lazy"
                />
              </div>
            )}

            {campus?.value && (
              <div className="contact_address">
                <h4>Main Campus</h4>
                <div className="location_bx">
                  <figure>
                    <img src={campus.image ?? ""} alt="contact icon" loading="lazy" />
                  </figure>
                  <p className="title24_36">{campus.value}</p>
                </div>
              </div>
            )}
          </div>

          <div className="contact_center">
            {toll?.value && (
              <div className="contact_info_box">
                <h4>Toll Free No</h4>
                <div className="icon_contact_bx">
                  <figure>
                    <img src={toll.image ?? ""} alt="toll icon" />
                  </figure>
                  <a className="title24_36" href={`tel:${toll.value}`}>
                    {toll.value}
                  </a>
                </div>
              </div>
            )}

            {phone?.value && (
              <div className="contact_info_box">
                <h4>Phone</h4>
                <div className="icon_contact_bx">
                  <figure>
                    <img src={phone.image ?? ""} alt="phone icon" />
                  </figure>
                  <a className="title24_36" href={`tel:${phone.value}`}>
                    {phone.value}
                  </a>
                </div>
              </div>
            )}

            {mail?.value && (
              <div className="contact_info_box">
                <h4>Mail Us on</h4>
                <div className="icon_contact_bx mail_box">
                  <figure>
                    <img src={mail.image ?? ""} alt="mail icon" />
                  </figure>
                  <a className="title24_36" href={`mailto:${mail.value}`}>
                    {mail.value}
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="contact_form_wrap">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}