import { Box, Container, Flex, Image, VStack } from '@chakra-ui/react';
import React from 'react';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionSubTitle from '../../components/atoms/SectionSubTitle';
import SectionTitle from '../../components/atoms/SectionTitle';
import reviewImg from './../../images/beste-flyttebyra-i-bergen.png';
import { Navigation, Pagination } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import elBil from './../../images/el-bil.png';
import SingleSlideAllService from '../../components/molecules/LandingPage/SingleSlideAllService';

const ReviewSection = () => {
    return (
        <Box bg='brand.200' py={16}>
            <Container maxW='container.xl' pb={8}>
                <SectionTitle>Product Reviews</SectionTitle>
            </Container>
            <Box maxW='1200px' mx='auto' position='relative' _after={{ content: '""', bg: '#333641', width: '103%', height: '84%', position: 'absolute', top: '50%', right: '0', transform: 'translateY(-50%)', zIndex: 0 }}>

                <Swiper
                    className='reviewSlider'
                    modules={[Navigation]}
                    spaceBetween={30}
                    slidesPerView={1}
                    speed={800}
                    navigation={true}>
                    <SwiperSlide>
                        <Flex align='center' backgroundSize='auto 100%' position='relative' zIndex={2} bg='blue.300' gap={10}>
                            <Image src={reviewImg?.src} alt='' boxSize='400px'></Image>
                            <Box>
                                <SectionSubTitle color='white'>Utsett faktura uten renter</SectionSubTitle>
                                <VStack spacing={7} align='flex-start'>
                                    <SectionTitle color='white'>Søk om utsettelse i dag</SectionTitle>
                                    <PrimaryButton>Les Mer</PrimaryButton>
                                </VStack>
                            </Box>
                        </Flex>
                    </SwiperSlide>
                </Swiper>
            </Box>
        </Box>
    );
};

export default ReviewSection;