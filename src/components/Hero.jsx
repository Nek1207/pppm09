import dog from '../assets/img.png'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

export default () => { 
    return (
        <section className="hero">
            <Swiper
                spaceBetween={50}
                slidesPerView={1}
                onSlideChange={() => console.log('slide change')}
                onSwiper={(swiper) => console.log(swiper)}
            >
                <SwiperSlide>
                    <div className="container">
                        <div className="hero__inner">
                            <div className="hero__image">
                                <img src={dog} alt="Dog" />
                            </div>

                            <div className="hero__content">
                                <span className="hero__label">SAVE 10 - 20% OFF</span>
                                <h1 className="hero__title">
                                    Best Destination <br />
                                    For <span>Your Pets</span>
                                </h1>
                                <button className="btn">SHOP NOW →</button>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="container">
                        <div className="hero__inner">
                            <div className="hero__image">
                                <img src={dog} alt="Dog" />
                            </div>

                            <div className="hero__content">
                                <span className="hero__label">NEW</span>
                                <h1 className="hero__title">
                                    Pet Shop <span>Sale</span>
                                </h1>
                                <button className="btn">SHOP NOW →</button>
                            </div>
                        </div>
                    </div></SwiperSlide>
                <SwiperSlide>
                    <div className="container">
                        <div className="hero__inner">
                            <div className="hero__image">
                                <img src={dog} alt="Dog" />
                            </div>

                            <div className="hero__content">
                                <span className="hero__label">Lorem ipsum dolor</span>
                                <h1 className="hero__title">
                                    Lorem ipsum dolor <br /> sit <span>amet</span>
                                </h1>
                                <button className="btn">SHOP NOW →</button>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </section>
    )
}