"use client"

import { useState } from "react"
import { Autoplay, EffectFade, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import type { Swiper as SwiperInstance } from "swiper"
import "swiper/css"
import "swiper/css/effect-fade"
import "swiper/css/pagination"
import '@/styles/department.css'
import '@/styles/home.css'

const slideTiming = 5000

function startProgressAnimation(swiper: SwiperInstance) {
    const pagination = swiper.el.parentElement?.querySelector(".dep_hero_pagination")
    if (!pagination) return

    pagination.querySelectorAll<SVGCircleElement>(".progress").forEach((progress) => {
        progress.style.animation = "none"
        void progress.getBoundingClientRect()
    })

    const activeProgress = pagination.querySelector<SVGCircleElement>(
        ".swiper-pagination-bullet-active .progress",
    )

    if (activeProgress) {
        activeProgress.style.animation = `progressAnim ${slideTiming}ms linear forwards`
    }
}

function setFacultyEvenSlides(swiper: SwiperInstance) {
    swiper.slides.forEach((slide) => {
        const index = Number(slide.getAttribute("data-swiper-slide-index"))
        if (Number.isNaN(index)) return
        slide.classList.toggle("faculty-even", index % 2 === 1)
    })
}

const bannerSlides = [
    { image: "/images/department/banner/school-banner.webp", mobileImage: "/images/department/banner/school-banner.webp" },
    { image: "/images/department/banner/school-banner.webp", mobileImage: "/images/department/banner/school-banner.webp" },
    { image: "/images/department/banner/school-banner.webp", mobileImage: "/images/department/banner/school-banner.webp" },
    { image: "/images/department/banner/school-banner.webp", mobileImage: "/images/department/banner/school-banner.webp" },
]

const programs = [
    { degree: "B. Tech", name: "Computer Science & Engineering" },
    { degree: "B. Tech", name: "Computer Science & Engineering (AIML)" },
    { degree: "M.Tech", name: "Computer Science & Engineering" },
    { degree: "Ph.D", name: "Computer Science & Engineering" },
]

const placementStudents = [
    { name: "Nikita Sharma", package: "18" },
    { name: "Abhinav Singh Chauhan", package: "24" },
    { name: "Nikita Sharma", package: "18" },
    { name: "Abhinav Singh Chauhan", package: "24" },
]

const recruiters = [
    "deloitte",
    "decathlon",
    "barclays",
    "bosch",
    "maersk",
    "network-18",
]

const faculty = [
    "dept_faculty_01.webp",
    "dept_faculty_02.webp",
    "dept_faculty_02.webp",
]

const facilities = [
    "Basic Computer Lab",
    "Microbiology Lab",
    "Biochemistry Lab",
    "Object-Oriented Programming Using C++ Lab",
    "Biochemistry Lab",
]

const researchItems = ["Research areas", "Research centres", "Find a researcher"]

const questions = [
    {
        question: "Are all programmes offered at JNU approved or recognized by any authority?",
        answer: "All the technical and professional programmes offered at JNU are approved by various regulatory bodies like UGC, AICTE, NCTE, BCI, INC, PCI, and MCI (now NMC). JNU is the best private university in Rajasthan to be accredited by the National Assessment and Accreditation Council (NAAC) after just 7 years of its establishment.",
    },
    {
        question: "What courses and programmes are offered by Jaipur National University or JNU?",
        answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ac ullamcorper lectus. Donec aliquet tristique imperdiet. Cras vestibulum, ex id scelerisque blandit, elit massa hendrerit augue, rutrum lobortis urna metus id urna.",
    },
    {
        question: "What is the duration of the course or programme?",
        answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ac ullamcorper lectus. Donec aliquet tristique imperdiet. Cras vestibulum, ex id scelerisque blandit, elit massa hendrerit augue, rutrum lobortis urna metus id urna.",
    },
    {
        question: "What is the minimum eligibility requirement for admission?",
        answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ac ullamcorper lectus. Donec aliquet tristique imperdiet. Cras vestibulum, ex id scelerisque blandit, elit massa hendrerit augue, rutrum lobortis urna metus id urna.",
    },
    {
        question: "How are the courses taught or what is the pedagogy?",
        answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ac ullamcorper lectus. Donec aliquet tristique imperdiet. Cras vestibulum, ex id scelerisque blandit, elit massa hendrerit augue, rutrum lobortis urna metus id urna.",
    },
]

const faqCategories = ["General", "Admissions", "Examinations", "Accomodation"]

function DepartmentPage() {
    const [activeFaqCategory, setActiveFaqCategory] = useState(0)
    const [openQuestion, setOpenQuestion] = useState<number | null>(0)

    return (
        <>
            <div className="deparment_banner">
                <Swiper
                    className="depart_hero"
                    modules={[Autoplay, EffectFade, Pagination]}
                    autoplay={{ delay: slideTiming, disableOnInteraction: false }}
                    loop
                    effect="fade"
                    speed={500}
                    pagination={{
                        el: ".dep_hero_pagination",
                        clickable: true,
                        renderBullet: (index, className) => `
                            <span class="${className}">
                                <span class="bullet-dot"></span>
                                <span class="bullet-content">
                                    <span class="bullet-num">${index + 1}</span>
                                    <svg class="progress-ring" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                                        <circle class="progressbg" cx="12" cy="12" r="11"></circle>
                                        <circle class="progress" cx="12" cy="12" r="11"></circle>
                                    </svg>
                                </span>
                            </span>
                        `,
                    }}
                    onSwiper={(swiper) => {
                        requestAnimationFrame(() => startProgressAnimation(swiper))
                        swiper.on("realIndexChange", () => {
                            requestAnimationFrame(() => startProgressAnimation(swiper))
                        })
                    }}
                >
                    {bannerSlides.map((slide, index) => (
                        <SwiperSlide key={`${slide.image}-${index}`}>
                            <picture>
                                <source media="(max-width: 767px)" srcSet={slide.mobileImage} />
                                <img src={slide.image} alt="School of Engineering and Technology banner" className="img-fluid w-100" />
                            </picture>
                        </SwiperSlide>
                    ))}
                </Swiper>
                <div className="dep_hero_pagination swiper-pagination"></div>

                <div className="container-fluid">
                    <div className="deparment_banner_content">
                        <div className="deparment_banner_tx">
                            <h1><span>School of</span> Engineering &amp; Technology</h1>
                            <div className="deparment_slider_logo">
                                <figure><img src="/images/department/banner/aicte-logo.webp" alt="AICTE logo" className="img-fluid" /></figure>
                                <p>Engineering and technology programs are approved by the All India Council for Technical Education (AICTE).</p>
                            </div>
                            <a href="#0" className="apply_now">Apply Now</a>
                        </div>
                    </div>
                </div>

                <div className="enquiry_form_box">
                    <div className="form_wrap">
                        <h2>Get Started!</h2>
                        <p>Enquiry Form-2026</p>
                        <form>
                            <input type="text" name="name" placeholder="Enter Name *" aria-label="Name" required />
                            <input type="email" name="email" placeholder="Enter Email Address *" aria-label="Email address" required />
                            <input type="tel" name="mobile" placeholder="Mobile Number" aria-label="Mobile number" />
                            {["State", "City", "Discipline", "School", "Program"].map((field) => (
                                <select key={field} name={field.toLowerCase()} defaultValue="" required={field !== "Program"} aria-label={field}>
                                    <option value="" disabled>{`Select ${field}${field === "Program" ? "" : " *"}`}</option>
                                </select>
                            ))}
                            <div className="captcha_box">
                                <img src="/images/captcha.webp" alt="Captcha" />
                                <input type="text" name="captcha" placeholder="Enter Captcha" aria-label="Enter captcha" />
                            </div>
                            <label className="checkbox">
                                <input type="checkbox" name="contact-consent" />
                                <span>
                                    I authorize JNU to contact me with notifications / <br />
                                    updates via call/ email/ SMS/ WhatsApp which <br /> overrides DND/NDNC registration
                                </span>
                            </label>
                            <button type="submit" className="submit_btn">Submit</button>
                        </form>
                    </div>
                </div>
            </div>

            <main>
                <section className="depart_stats_wrapper">
                    <div className="container">
                        <div className="col-lg-10 mx-auto">
                            <ul>
                                <li><h3>20<sup>+</sup></h3>Years of Legacy</li>
                                <li><h3>5K<sup>+</sup></h3>Graduates studentd</li>
                                <li><h3>150<sup>+</sup></h3>State of Art Labs</li>
                                <li><img src="/images/department/qs-logo.webp" className="img-fluid" alt="QS logo" /></li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="depart_about">
                    <div className="max-container-lg">
                        <div className="container">
                            <div className="col-lg-10 mx-auto">
                                <div className="school_title">
                                    <h3 className="font18">ABOUT DEPARTMENT OF</h3>
                                    <h4 className="font42">Computer Science &amp; Engineering</h4>
                                    <blockquote>The Department of Computer Science &amp; Engineering (CSE) trains students in software systems, algorithms, AI, and data science, combining classroom theory with hands-on labs, industry projects, and research opportunities</blockquote>
                                </div>
                            </div>
                        </div>
                        <div className="dep_about_banner">
                            <figure><img src="/images/department/depart_about_bg.webp" className="img-fluid" alt="Department" /></figure>
                            <div className="container">
                                <div className="dep_abt_ypath">
                                    <h3 className="font30">Your Pathway to Excellence</h3>
                                    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem</p>
                                    <ul>
                                        {["Global Educational Experience", "Centers of Excellence", "Industry Collaboration"].map((item) => (
                                            <li key={item}><a href="#">{item} <img src="/images/nav-arrow-next.svg" className="img-fluid" alt="arrow" /></a></li>
                                        ))}
                                    </ul>
                                    <a href="#" className="virtual_tour_about">
                                        <figure><img src="/images/360-degrees.svg" className="img-fluid" alt="360" /></figure>
                                        Virtual Tour
                                    </a>
                                    <a href="#" className="apply_now">Apply Now</a>
                                </div>
                            </div>
                        </div>
                        <div className="container">
                            <div className="dep_abt_mission">
                                <div className="dep_abu_migrid">
                                    <div className="dep_abmis_desc">
                                        <p>The Department of Computer Science &amp; Engineering delivers a balanced education in core computing (algorithms, operating systems, databases) and emerging areas (artificial intelligence, machine learning, data science, cybersecurity, cloud and distributed systems).</p>
                                        <p>The department emphasizes project-based learning, research-led courses, and industry collaboration to prepare graduates for technical roles, entrepreneurship, and advanced study</p>
                                    </div>
                                    <div className="dep_amis_rgt">
                                        <h4 className="font21">Mission</h4>
                                        <h5 className="font21">To educate competent, ethical computer scientists and engineers who can design scalable systems, innovate in research, and solve real-world problems.</h5>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="depart_prosec">
                    <div className="max-container-lg">
                        <div className="deprt_progbox">
                            <div className="container">
                                <div className="school_title">
                                    <h3 className="font18">PROGRAMS OFFERED</h3>
                                    <h4 className="font42">Igniting Minds, Inspiring Futures</h4>
                                </div>
                                <ul className="dep_program_list">
                                    {programs.map((program) => (
                                        <li key={`${program.degree}-${program.name}`}>
                                            <span>{program.degree}</span>
                                            <p className="pro_name">{program.name}</p>
                                            <figure><img src="/images/nav-arrow-next.svg" alt="next arrow" /></figure>
                                            <a href="#" className="overlap_btn" aria-label={`${program.degree} ${program.name}`}></a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className="depat_program_bottom" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                            <div className="depart_pbleft"><p>Explore <strong>100+ Programs.</strong> Start Your Future-ready Career</p></div>
                            <div className="depart_pbrgt">
                                <ul>
                                    <li><a href="mailto:admissions@jnujaipur.ac.in"><figure><img src="/images/mail-yellow.svg" className="img-fluid" alt="mail" /></figure>admissions@jnujaipur.ac.in</a></li>
                                    <li><a href="tel:1800-102-1900"><figure><img src="/images/phone-yellow.svg" className="img-fluid" alt="phone" /></figure>1800-102-1900</a></li>
                                </ul>
                                <div className="depat_brochbtn">
                                    <a className="download_brochure" href="#"><figure><img src="/images/pdf-icon.svg" className="img-fluid" alt="brochure" /></figure>Download Brochure</a>
                                    <a href="#" className="apply_now">Apply Now</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="dep_hodsec">
                    <div className="dep_hod_main">
                        <div className="container">
                            <div className="dep_hod_grid">
                                <div className="dep_hod_img"><figure><img src="/images/department/dep_hod.webp" className="img-fluid" alt="Head of Department" /></figure></div>
                                <div className="dep_hod_content">
                                    <figure><img src="/images/qoute.svg" alt="" /></figure>
                                    <h3 className="font21">HOD Message</h3>
                                    <h4 className="font24">Welcome to the new academic year! As the Head of the Department, I am thrilled to see our department grow and thrive.</h4>
                                    <p>Our commitment to excellence in education and research remains unwavering. This year, we have exciting new projects, collaborations, and opportunities lined up for you. I encourage each one of you to actively participate and make the most of these opportunities. Together, let&apos;s continue to strive for excellence and make our department a beacon of knowledge and innovation.</p>
                                    <div className="dep_hod_info">
                                        <span>Best regards,</span>
                                        <h3 className="font21">HOD Message</h3>
                                        <span>HOD, CSE</span>
                                        <ul className="dep_mailbx">
                                            <li><a href="mailto:apurvagiridhar@bimtech.ac.in"><span><img src="/images/mail-orange.svg" alt="mail" /></span>apurvagiridhar@bimtech.ac.in</a></li>
                                            <li><a href="https://linkedin.com/in/aartimohankalnawat" target="_blank" rel="noreferrer"><span><img src="/images/linkedin-white.svg" alt="LinkedIn" /></span>linkedin.com/in/aartimohankalnawat...</a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="depat_placement_section">
                    <div className="max-container-lg">
                        <div className="placement_wrapper">
                            <div className="container">
                                <div className="placement_header">
                                    <div className="head_title">
                                        <h3 className="font18" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">PLACEMENTS</h3>
                                        <blockquote data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">Trusted by Leading<br />Global Employers</blockquote>
                                    </div>
                                    <div className="placement_header_right" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">
                                        <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa.</p>
                                        <a href="#"><img src="/images/nav-arrow-next.svg" className="img-fluid" alt="arrow" /></a>
                                    </div>
                                </div>
                                <div className="placement_grid">
                                    <div className="placement_left">
                                        <Swiper
                                            className="dep_placement_slider"
                                            modules={[Autoplay]}
                                            autoplay={{
                                                delay: 3000,
                                                disableOnInteraction: false,
                                                pauseOnMouseEnter: true,
                                            }}
                                            speed={1000}
                                            slidesPerView={1}
                                            spaceBetween={0}
                                            loop
                                            effect="slide"
                                            grabCursor
                                            breakpoints={{
                                                320: { slidesPerView: 1, spaceBetween: 10 },
                                                768: { slidesPerView: 2, spaceBetween: 20 },
                                                992: { slidesPerView: 2, spaceBetween: 25 },
                                                1200: { slidesPerView: 2, spaceBetween: 26 },
                                            }}
                                        >
                                            {placementStudents.map((student, index) => (
                                                <SwiperSlide key={`${student.name}-${index}`}>
                                                    <div className="placement_Bx image">
                                                        <figure><img src="/images/department/placement-placeholder.webp" alt="placement" className="img-fluid" /></figure>
                                                        <div className="placement_cnt">
                                                            <div className="placement_des"><h4>{student.name}</h4><p>placed at Cognizant</p></div>
                                                            <figcaption><span>{student.package}</span> LPA</figcaption>
                                                        </div>
                                                    </div>
                                                </SwiperSlide>
                                            ))}
                                        </Swiper>
                                    </div>
                                    <div className="placement_right">
                                        <ul>
                                            <li data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200"><h4>6.5K<sup>+</sup></h4><p>Job Offers Secured Across Multiple Domains and Sectors</p></li>
                                            <li data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400"><h4>27<span>LPA</span></h4><p>Highest Placement Package Offered by Top Recruiters</p></li>
                                            <li data-aos="fade-up" data-aos-duration="1000" data-aos-delay="600"><h4>5.5<span>LPA</span></h4><p>Average Placement Package Offered to Our Graduates</p></li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="placement_logos" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="600">
                                    <Swiper className="depat_placement_logo_swiper" modules={[Autoplay]} autoplay={{ delay: 2000, disableOnInteraction: false }} loop slidesPerView={2} breakpoints={{ 576: { slidesPerView: 3 }, 768: { slidesPerView: 4 }, 992: { slidesPerView: 6 } }}>
                                        {recruiters.map((recruiter) => (
                                            <SwiperSlide key={recruiter}><figure><img src={`/images/department/${recruiter}.webp`} alt={recruiter} className="img-fluid" /></figure></SwiperSlide>
                                        ))}
                                    </Swiper>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="dep_faculty_section">
                    <div className="container">
                        <div className="depa_fac_head">
                            <div className="head_title">
                                <h3 className="font18" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">FACULTY</h3>
                                <blockquote data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">Shaping Future Engineers <br /> Through Academic Excellence</blockquote>
                            </div>
                            <div className="dep_fhead_rgt" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                                <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque</p>
                                <a href="#"><img src="/images/nav-arrow-next.svg" className="img-fluid" alt="arrow" /></a>
                            </div>
                        </div>
                    </div>
                    <div className="max-container pe-lg-0 me-lg-0">
                        <div className="depfac_slider_sec">
                            <Swiper
                                className="depart_faculty"
                                modules={[Autoplay]}
                                autoplay={{ delay: 3000, disableOnInteraction: false }}
                                speed={2000}
                                slidesPerView={1}
                                spaceBetween={2}
                                loop
                                effect="slide"
                                grabCursor
                                breakpoints={{
                                    320: { slidesPerView: 1, spaceBetween: 0 },
                                    768: { slidesPerView: 2, spaceBetween: 0 },
                                    992: { slidesPerView: 3, spaceBetween: 2 },
                                    1200: { slidesPerView: 3.4, spaceBetween: 2 },
                                }}
                                onInit={setFacultyEvenSlides}
                                onLoopFix={setFacultyEvenSlides}
                            >
                                {faculty.map((image, index) => (
                                    <SwiperSlide key={`${image}-${index}`}>
                                        <div className="depat_faculty_bx image">
                                            <figure className={index === 0 ? "dep_fac_img" : undefined}><img src={`/images/department/${image}`} alt="Faculty member" className="img-fluid" /></figure>
                                            <div className="dep_facubx_btm"><h5 className="font18">Dr. Arvind Mehra</h5><p>Professor of Mechanical Engineering</p></div>
                                            <a href="#" className="overlap_btn" aria-label="View Dr. Arvind Mehra profile"></a>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                </section>

                <section className="dep_research_section">
                    <div className="container">
                        <div className="depa_fac_head">
                            <div className="head_title">
                                <h3 className="font18" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">RESEARCH</h3>
                                <blockquote data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">Advancing Knowledge, <br />Driving Innovation</blockquote>
                            </div>
                            <div className="dep_fhead_rgt" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                                <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque</p>
                                <a href="#"><img src="/images/nav-arrow-next.svg" className="img-fluid" alt="arrow" /></a>
                            </div>
                        </div>
                        <div className="dep_research_grid">
                            {researchItems.map((item) => (
                                <div className="dep_research_Bx" key={item}>
                                    <figure><img src="/images/department/research_01.webp" className="img-fluid" alt="research" /></figure>
                                    <figcaption><h4>{item}</h4><p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium</p></figcaption>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="dept_facilites_sec">
                    <div className="container">
                        <div className="depa_fac_head">
                            <div className="head_title">
                                <h3 className="font18" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">LAB FACILITES</h3>
                                <blockquote data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">Beyond Classrooms, Into Community</blockquote>
                                <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem</p>
                                <a href="#" className="arrow_box"><img src="/images/nav-arrow-next.svg" className="img-fluid" alt="arrow" /></a>
                            </div>
                            <div className="dep_fhead_rgt" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                                <ul className="school_research_counter">
                                    <li><figcaption>150 <sup>+</sup></figcaption><p>Acres Green <br /> Campus</p></li>
                                    <li><figcaption>300 <sup>+</sup></figcaption><p>State-of-the-Art <br /> Labs</p></li>
                                    <li><figcaption>250 <sup>+</sup></figcaption><p>Smart <br /> Classrooms</p></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="dep_facilitysec">
                        <Swiper className="dep_facilitis" modules={[Autoplay]} autoplay={{ delay: 3000, disableOnInteraction: false }} loop slidesPerView={1} breakpoints={{ 576: { slidesPerView: 2 }, 992: { slidesPerView: 3 }, 1200: { slidesPerView: 4 } }}>
                            {facilities.map((facility, index) => (
                                <SwiperSlide key={`${facility}-${index}`}>
                                    <div className="dept_facilites_bx image">
                                        <figure><img src="/images/department/dept_facilites_01.webp" alt="Research facility" className="img-fluid" /></figure>
                                        <div className="dept_fac_bx_bottom"><p>{facility}</p></div>
                                        <a href="#" className="overlap_btn" aria-label={facility}></a>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </section>

                <section className="happening_section">
                    <div className="container-fluid">
                        <div className="happening_header">
                            <h5 className="font18">HAPPENINGS@JNU</h5>
                            <a href="#"><img src="/images/nav-arrow-next.svg" className="img-fluid" alt="arrow" /></a>
                        </div>
                        <div className="happening_grid">
                            <div className="happening_Bx" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                                <div className="happening_video">
                                    <figure className="happ_video_wrap">
                                        <img src="/images/happening-placeholder.webp" className="img-fluid" alt="Happening at JNU" />
                                        <button className="video_btn play_btn" type="button" aria-label="Play campus video"><img src="/images/play-icon.svg" alt="Play" /></button>
                                        <div className="happ_video"><video muted loop playsInline controls><source src="/images/campus-video.mp4" type="video/mp4" /></video></div>
                                    </figure>
                                    <div className="happening_video_cnt">
                                        <time className="date">28 <span>Mar <br />26</span></time>
                                        <p>TEDx JNU. Beyond the Obvious – Breaking Patterns, Building Futures</p>
                                        <a className="happ_next" href="#"><img src="/images/next.svg" className="img-fluid" alt="next" /></a>
                                    </div>
                                </div>
                                <div className="happ_grid">
                                    <figure><img src="/images/happening-placeholder-2.webp" className="img-fluid" alt="Happening at JNU" /></figure>
                                    <div className="happ_Bx"><time className="date">25 <span>Feb <br />26</span></time><p>Talk on Ambekar Vision of Social Justice &amp; The Constitution in the Twenty-First Century</p><span className="happ_next"><img src="/images/next.svg" className="img-fluid" alt="next" /></span><a href="#" className="overlap_btn"></a></div>
                                </div>
                            </div>
                            <div className="happening_Bx" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">
                                <div className="happ_sch">
                                    <div className="happ_sch_Bx"><time className="date">27 <span>Mar <br />26</span></time><p>12th Professor V.S. Mani Memorial International Law Moot Court Competition - 2026</p></div>
                                    <figure><img src="/images/happ_logo.webp" className="img-fluid" alt="JNU" /></figure>
                                    <span className="happ_next"><img src="/images/next.svg" className="img-fluid" alt="next" /></span>
                                    <a href="#" className="overlap_btn"></a>
                                </div>
                                <div className="happ_grid">
                                    <div className="happ_left">
                                        <div className="happ_Bx"><time className="date">27 <span>Feb <br />26</span></time><p>Largest Millet Based Pizza - India Book of Records Attempt</p><span className="happ_next"><img src="/images/next.svg" className="img-fluid" alt="next" /></span><a href="#" className="overlap_btn"></a></div>
                                        <figure><img src="/images/happening-placeholder-2.webp" className="img-fluid" alt="Happening at JNU" /></figure>
                                    </div>
                                    <div className="happening_img">
                                        <figure><img src="/images/happening-placeholder.webp" className="img-fluid" alt="Happening at JNU" /></figure>
                                        <div className="happening_img_cnt"><time className="date">27 <span>Jan <br />26</span></time><p>Guest Lecture on “New Trends in Millet Technology” by Dr. Satyen Yadav, Chairman, India Millet Initiative</p><span className="happ_next"><img src="/images/next.svg" className="img-fluid" alt="next" /></span><a href="#" className="overlap_btn"></a></div>
                                    </div>
                                </div>
                            </div>
                            <div className="happening_Bx" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="600">
                                <div className="happ_grid">
                                    <figure><img src="/images/happening-placeholder-2.webp" className="img-fluid" alt="Happening at JNU" /></figure>
                                    <div className="happ_Bx"><time className="date">10 <span>Oct <br />25</span></time><p>CPR Training of general public and community</p><span className="happ_next"><img src="/images/next.svg" className="img-fluid" alt="next" /></span><a href="#" className="overlap_btn"></a></div>
                                </div>
                                <div className="happening_img">
                                    <figure><img src="/images/happening-placeholder.webp" className="img-fluid" alt="Happening at JNU" /></figure>
                                    <div className="happening_img_cnt"><time className="date">12 <span>Nov <br />25</span></time><p>Guest Lecture on “AIML for Bio-medical applications” by Dr. D. Narendhar Singh</p><span className="happ_next"><img src="/images/next.svg" className="img-fluid" alt="next" /></span><a href="#" className="overlap_btn"></a></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="faq_section custom-tabs">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-10 mx-auto">
                                <h4 className="font42" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">Frequently Asked Questions</h4>
                                <div className="faq_tab">
                                    <ul className="home_tabs" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">
                                        {faqCategories.map((category, index) => (
                                            <li className={activeFaqCategory === index ? "home_active" : ""} key={category}>
                                                <button type="button" onClick={() => { setActiveFaqCategory(index); setOpenQuestion(0) }}>{category}</button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="faq_question" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="500">
                                    {faqCategories.map((category, categoryIndex) => (
                                        <div className={`home_tab_content tab${categoryIndex + 1}`} key={category} hidden={activeFaqCategory !== categoryIndex}>
                                            <h3 className="d_active tab_drawer_heading">{category}</h3>
                                            {categoryIndex === 0 && (
                                                <div className="faq_accordion">
                                                    <div className="accordion">
                                                        {questions.map((item, index) => (
                                                            <div className="accordion_tab" key={item.question}>
                                                                <button type="button" className="tab_heading" aria-expanded={openQuestion === index} onClick={() => setOpenQuestion(openQuestion === index ? null : index)}>
                                                                    <h5>{item.question}</h5>
                                                                </button>
                                                                <div className="tab_content" hidden={openQuestion !== index}><p>{item.answer}</p></div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                            {categoryIndex > 0 && <div className="faq_accordion"></div>}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}

export default DepartmentPage