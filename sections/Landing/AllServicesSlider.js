import { Box, Container } from '@chakra-ui/react';
import React from 'react';
import { Navigation, Pagination } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import SectionTitle from '../../components/atoms/SectionTitle';
import TextBlock from '../../components/atoms/TextBlock';
import elBil from './../../images/el-bil.png';
import SingleSlideAllService from '../../components/molecules/LandingPage/SingleSlideAllService';
import PrimaryButton from '../../components/atoms/PrimaryButton';

const AllServicesSlider = () => {
    return (
        <Box as='section' py={16} px={{ base: 5, lg: 0 }}>
            <Container maxW='container.xl' pb={8}>
                <SectionTitle>Alle våre tjenester</SectionTitle>
                <TextBlock>Les mer eller bestill en av våre tjnester</TextBlock>

                <Box>
                    <Swiper
                        className='allServiceSlider'
                        modules={[Pagination, Navigation]}
                        spaceBetween={30}
                        slidesPerView={4}
                        speed={800}
                        navigation={true}
                        pagination={{
                            clickable: true,
                        }}
                        breakpoints={{
                            0: {
                                slidesPerView: 1,
                                spaceBetween: 20,
                                slidesOffsetBefore: 0
                            },
                            420: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                                slidesOffsetBefore: 0
                            },
                            780: {
                                slidesPerView: 3,
                                spaceBetween: 30,
                                slidesOffsetBefore: 0
                            },
                            980: {
                                slidesPerView: 4,
                                spaceBetween: 40,
                                slidesOffsetBefore: 90
                            },
                        }}
                    >

                        <SwiperSlide>
                            <SingleSlideAllService
                                percent='10%'
                                imageIcon={elBil}
                                sliderTitle='Lakkering'
                                buttonTitle='Les Mer'
                                price='$15.99'
                            />
                        </SwiperSlide>
                        <SwiperSlide>
                            <SingleSlideAllService
                                percent='-15%'
                                imageIcon={elBil}
                                sliderTitle='EL Bil'
                                buttonTitle='Les Mer'
                                price='$15.99'
                            />
                        </SwiperSlide>
                        <SwiperSlide>
                            <SingleSlideAllService
                                percent='NEW'
                                color='blue.600'
                                imageIcon={elBil}
                                sliderTitle='Service'
                                buttonTitle='Les Mer'
                            />
                        </SwiperSlide>
                        <SwiperSlide>
                            <SingleSlideAllService
                                percent='NEW'
                                color='blue.600'
                                imageIcon={elBil}
                                sliderTitle='Bilelektronisk'
                                buttonTitle='Les Mer'
                                price='$15.99'
                            />
                        </SwiperSlide>
                        <SwiperSlide>
                            <SingleSlideAllService
                                percent='NEW'
                                color='blue.600'
                                imageIcon={elBil}
                                sliderTitle='Reparasjon'
                                buttonTitle='Les Mer'
                            />
                        </SwiperSlide>
                        <SwiperSlide>
                            <SingleSlideAllService
                                percent='NEW'
                                color='blue.600'
                                imageIcon={elBil}
                                sliderTitle='Aircondition'
                                buttonTitle='Les Mer'
                            />
                        </SwiperSlide>
                    </Swiper>
                </Box>
                <Box pl={{ lg: '90px' }} mt={10}>
                    <PrimaryButton>All Products</PrimaryButton>
                </Box>
            </Container>
        </Box>
    );
};

export default AllServicesSlider;