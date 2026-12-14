export default function ConvocationVideoSection() {
  return (
    <section
      className="video_tab custom-tabs"
      data-aos="fade-up"
      data-aos-duration="1000"
      data-aos-delay="200"
    >
      <div className="container-lg">
        <div className="video_section">
          <video
            autoPlay
            muted
            loop
            playsInline
            controls
            aria-label="12th Convocation video"
          >
            <source src="/images/convocation-12th.mp4" type="video/mp4" />
            Your browser does not support the video element.
          </video>
        </div>
      </div>
    </section>
  );
}
