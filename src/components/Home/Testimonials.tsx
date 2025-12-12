// src/components/Home/Testimonials.tsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

interface Testimonial {
  id: number;
  name: string;
  designation: string;
  message: string;
  image: string;
}

interface Props {
  testimonials: Testimonial[];
}

const Testimonials: React.FC<Props> = ({ testimonials }) => {
  return (
    <section className="section-full bg-white p-t80 p-b80">
      <div className="container">
        <div className="section-head text-center mb-5">
          <h2 className="text-primary">What Our Clients Say</h2>
          <p className="text-muted">
            Here’s what some of our clients have shared about working with us.
          </p>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000 }}
          loop={true}
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <div className="card border-0 shadow-sm p-4 text-center mx-auto" style={{ maxWidth: "700px" }}>
                <div className="mb-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="rounded-circle"
                    width={90}
                    height={90}
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <p className="mb-4 fst-italic">“{testimonial.message}”</p>
                <h6 className="fw-bold mb-0">{testimonial.name}</h6>
                <small className="text-muted">{testimonial.designation}</small>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
