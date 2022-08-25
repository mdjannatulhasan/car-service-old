import { Box, Container, Divider, Flex, Image, Text, VStack } from '@chakra-ui/react';
import React from 'react';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionSubTitle from '../../components/atoms/SectionSubTitle';
import SectionTitle from '../../components/atoms/SectionTitle';
import reviewImg from './../../images/beste-flyttebyra-i-bergen.png';
import { Navigation, Pagination } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import elBil from './../../images/el-bil.png';
import SingleSlideAllService from '../../components/molecules/LandingPage/SingleSlideAllService';
import TextBlock from '../../components/atoms/TextBlock';
import ReviewSliderTitle from '../../components/atoms/ReviewSliderTitle';
import { StarIcon } from '@heroicons/react/solid';
import ReviewSlider from '../../components/molecules/LandingPage/ReviewSlider';

const ReviewSection = () => {
    return (
        <Box bg='brand.200' py={16}>
            <Container maxW='container.xl'>
                <SectionTitle>Product Reviews</SectionTitle>

                <Box maxW='1200px' mx='auto' position='relative' _after={{ content: '""', bg: '#333641', width: '103%', height: '84%', position: 'absolute', top: '50%', right: '0', transform: 'translateY(-50%)', zIndex: 0 }} mt={8}>

                    <Swiper
                        className='reviewSlider'
                        modules={[Navigation]}
                        spaceBetween={30}
                        slidesPerView={1}
                        speed={800}
                        navigation={true}>
                        <SwiperSlide>
                            <ReviewSlider
                                image={reviewImg}
                                sliderTitle='BRILE water filter carafe'
                                price='$29.99'
                                text='“Great bottle, I had interdum at ante porta, eleifend feugiat nunc. In semper euismod mi a accumsan. Thank you, thank you so much! 👏💥”'
                                nameWithAddress='Alice Kenowski, NYC'
                            />
                        </SwiperSlide>
                        <SwiperSlide>
                            <ReviewSlider
                                image={reviewImg}
                                sliderTitle='BRILE water filter carafe'
                                price='$29.99'
                                text='“Great bottle, I had interdum at ante porta, eleifend feugiat nunc. In semper euismod mi a accumsan. Thank you, thank you so much! 👏💥”'
                                nameWithAddress='Alice Kenowski, NYC'
                            />
                        </SwiperSlide>
                        <SwiperSlide>
                            <ReviewSlider
                                image={reviewImg}
                                sliderTitle='BRILE water filter carafe'
                                price='$29.99'
                                text='“Great bottle, I had interdum at ante porta, eleifend feugiat nunc. In semper euismod mi a accumsan. Thank you, thank you so much! Thank you, thank you so much! 👏💥”'
                                nameWithAddress='Alice Kenowski, NYC'
                            />
                        </SwiperSlide>
                    </Swiper>
                </Box>
                <Box textAlign='center' mt={16}>
                    <PrimaryButton bg='black'>Show More</PrimaryButton>
                </Box>
            </Container>
        </Box>
    );
};

export default ReviewSection;