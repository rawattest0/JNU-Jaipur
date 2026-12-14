import Image from "next/image";

const socialWallImages = [
  "/images/social-img01.webp",
  "/images/social-img02.webp",
  "/images/social-img03.webp",
  "/images/social-img04.webp",
];

export default function SocialWallSection() {
  return (
    <section className="jnu_social_wall">
      <div className="container">
        <div className="head_title">
          <blockquote
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            Convocation Social Wall
          </blockquote>
        </div>
        <ul className="social_wall_grid">
          {socialWallImages.map((image, index) => (
            <li key={image}>
              <Image
                src={image}
                className="img-fluid image"
                alt={`Convocation social moment ${index + 1}`}
                width={640}
                height={640}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
