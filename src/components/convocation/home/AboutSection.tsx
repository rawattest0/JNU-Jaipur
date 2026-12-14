import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="about_section">
      <div className="container">
        <div className="about_section_wrapper">
          <figure>
            <Image
              src="/images/about-us.webp"
              alt="Jaipur National University convocation ceremony"
              width={900}
              height={700}
              className="img-fluid w-100 image"
            />
          </figure>
          <div className="about_us">
            <h2
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="200"
            >
              About Us
            </h2>
            <p
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="400"
            >
              Jaipur National University&apos;s 15th Convocation was held on
              February 14, 2026, celebrating the remarkable achievements of its
              graduating class. The landmark event marked the beginning of an
              impact-driven journey for over 1753 graduates, as they step into
              the world to create meaningful change.
            </p>
            <p
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="600"
            >
              The ceremony was graced by Chief Guest Sh. Harsh Malhotra,
              Hon&apos;ble Minister of State for Corporate Affairs and Road,
              Transport &amp; Highways; Guest of Honour Dr. K.R. Laxminarayan,
              Chief Endowment Officer at the Azim Premji Foundation; and
              Hon&apos;ble Chancellor Dr. Sandeep Bakshi.
            </p>
            <a
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="800"
              href="#convocation-events"
              aria-label="Explore past convocation events"
            >
              <Image
                className="img-fluid"
                alt=""
                src="/images/nav-arrow-next.svg"
                width={24}
                height={24}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
