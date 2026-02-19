import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";

function PropertyGallery({ images }) {
  return (
    <Swiper
      modules={[Navigation, Pagination]}
      navigation
      pagination={{ clickable: true }}
      spaceBetween={10}
      slidesPerView={1}
      className="rounded-2xl overflow-hidden"
    >
      {images.map((img, index) => (
        <SwiperSlide key={index}>
          <img
            src={img}
            alt={`Property Image ${index + 1}`}
            className="w-full h-80 object-cover rounded-2xl"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default PropertyGallery;
