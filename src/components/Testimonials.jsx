import React, { useEffect, useState } from 'react'
import { Autoplay, Navigation, Pagination, Parallax } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import { getAllTestimonialPublic } from '../Redux/ActionCreators/CartActionCreator'
import { useDispatch, useSelector } from 'react-redux'
let options = {
  speed: 600,
  parallex: true,
  slidesPerView: 3,
  spaceBetween: 0,
  navigation: true,
  loop: true,
  pagination: { clickable: true },
  breakpoints: {
    0: {
      slidesPerView: 1,
      spaceBetween: 0
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 30
    },
    992: {
      slidesPerView: 3,
      spaceBetween: 30
    }
  },
  pagination: {
    clickable: true
  },
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  modules: [Parallax, Pagination, Navigation, Autoplay]
}

export default function Testimonials({ title, pId }) {

  let PublicTestimonialStateData = useSelector(state => state.PublicTestimonialStateData)
  let [review, setReview] = useState([])

  let dispatch = useDispatch()
  useEffect(() => {
    dispatch(getAllTestimonialPublic())
  }, [])
  useEffect(() => {
   // console.log(PublicTestimonialStateData)
    //console.log(title, pId)
    if (title === "Product") {
      //console.log("In if block")
      let x = PublicTestimonialStateData?.item.filter(x => x.productId == pId)
      setReview(x)
    } else {
      setReview(PublicTestimonialStateData.item)
    }
    //console.log(review)
  }, [PublicTestimonialStateData])
  return (
    <div>



      <div id="testimonials" className="testimonials section">

        <div className="container" data-aos="fade-up" data-aos-delay="100">

          <div className="swiper init-swiper">

            <div className="swiper-wrapper">
              <Swiper {...options}>
                {review?.map(item => {
                  return <SwiperSlide>
                    <div className="swiper-slide">
                      <div className="testimonial-item">
                        <h3>{item.fullName}</h3>
                        <div className="stars">
                          {Array.from({ length: item.rating }, (_, i) => (
                            <i key={i} className="bi bi-star-fill"></i>
                          ))}
                        </div>

                        <p>
                          <i className="bi bi-quote quote-icon-left"></i>
                          <span>{item.message}.</span>
                          <i className="bi bi-quote quote-icon-right"></i>
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                })}
              </Swiper>
            </div>
            <div className="swiper-pagination"></div>
          </div>

        </div>

      </div>
    </div>
  )
}
