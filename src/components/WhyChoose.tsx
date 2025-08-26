import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

type Testimonial = {
  id: number;
  quote: string;
  name: string;
  location: string;
  pharmacy: string;
  image: string;
};

const platformName = "Pharmmar";

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "{platform} has really transformed how we handle stock. No more juggling calls to multiple suppliers for quotes—everything is now in one easy-to-use platform, saving us time and hassle.",
    name: "Fatima Oyekanmi",
    pharmacy: "Medpro Pharmacy",
    location: "Lagos",
    image: "https://randomuser.me/api/portraits/women/79.jpg",
  },
  {
    id: 2,
    quote:
      "{platform} gives me confidence when sourcing meds. I know I’m dealing with verified suppliers, and that gives me peace of mind.",
    name: "Chuka Nwosu",
    pharmacy: "HealthPlus Nigeria",
    location: "Abuja",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 3,
    quote:
      "{platform} is the reason my shelves are never empty. Everything’s in one place. Simple, efficient, and reliable.",
    name: "Blessing Okoro",
    pharmacy: "CityMed Pharmacy",
    location: "Port Harcourt",
    image: "https://randomuser.me/api/portraits/women/85.jpg",
  },
];

// 🔽 Custom Arrow Components
const NextArrow = (props: any) => {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute z-10 top-1/2 right-4 transform -translate-y-1/2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-full w-10 h-10 flex items-center justify-center shadow-md"
      aria-label="Next testimonial"
    >
      ❯
    </button>
  );
};

const PrevArrow = (props: any) => {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute z-10 top-1/2 left-4 transform -translate-y-1/2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-full w-10 h-10 flex items-center justify-center shadow-md"
      aria-label="Previous testimonial"
    >
      ❮
    </button>
  );
};

// 🔽 Slider settings with arrows
const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 600,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 6000,
  pauseOnHover: true,
  arrows: true,
  nextArrow: <NextArrow />,
  prevArrow: <PrevArrow />,
};

const WhyChoose: React.FC = () => {
  return (
    <section
      className="px-6 py-16 bg-white flex justify-center"
      role="region"
      aria-label="testimonial carousel"
    >
      <div className="w-full max-w-4xl relative">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-full shadow-sm mb-4">
            <img
              src="https://cdn-icons-png.flaticon.com/512/6012/6012125.png"
              alt="Testimonies"
              className="w-5 h-5 mr-2"
            />
            <span className="text-sm text-gray-700 font-medium">
              TESTIMONIES
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            What Our <br className="block md:hidden" />
            Distributors Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear What Our Dedicated Distributors Have to Say About Their Amazing
            Experiences and Successes, Sharing Their Honest and Inspiring
            Stories!
          </p>
        </div>

        {/* Carousel */}
        <Slider {...sliderSettings}>
          {testimonials.map((testimonial) => {
            const quoteWithPlatform = testimonial.quote.replace(
              "{platform}",
              platformName
            );
            return (
              <div key={testimonial.id} className="p-4">
                <div className="flex flex-col md:flex-row items-center bg-gray-50 rounded-xl border border-gray-200 shadow-sm p-6">
                  {/* Avatar */}
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover mb-4 md:mb-0 md:mr-6"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/default-avatar.png"; // Make sure this image exists in public/
                    }}
                  />

                  {/* Content */}
                  <div className="text-left">
                    <p className="text-gray-700 text-lg leading-relaxed mb-4">
                      {quoteWithPlatform}
                    </p>

                    {/* Author Info */}
                    <div className="text-sm text-gray-600">
                      <p className="font-semibold text-gray-900">
                        {testimonial.name}
                      </p>
                      <p>{testimonial.pharmacy}</p>
                      <p>{testimonial.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </Slider>
      </div>
    </section>
  );
};

export default WhyChoose;
