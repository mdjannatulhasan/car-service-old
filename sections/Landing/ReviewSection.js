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
                        <Flex align='center' backgroundSize='auto 100%' position='relative' zIndex={2} bg='white' gap={10}>
                            <Image src={reviewImg?.src} alt='' boxSize='400px'></Image>
                            <Box px={10}>
                                <VStack spacing={8} align='flex-start'>
                                    <Box>
                                        <ReviewSliderTitle>BRILE water filter carafe</ReviewSliderTitle>
                                        <Text color='linkText.500' fontWeight={700}>$29.99</Text>
                                    </Box>
                                    <Divider />
                                    <Flex>
                                        <StarIcon width={30} color='#ff7f0a' />
                                        <StarIcon width={30} color='#ff7f0a' />
                                        <StarIcon width={30} color='#ff7f0a' />
                                        <StarIcon width={30} color='#ff7f0a' />
                                        <StarIcon width={30} color='#FDF1E9' />
                                    </Flex>
                                    <TextBlock pt='0'>“Great bottle, I had interdum at ante porta, eleifend feugiat nunc. In semper euismod mi a accumsan. Thank you, thank you so much! 👏💥”</TextBlock>
                                </VStack>
                                <Text fontWeight={700} mt={8}>Alice Kenowski, NYC</Text>
                            </Box>
                        </Flex>
                    </SwiperSlide>
                </Swiper>
            </Box>
            <Box textAlign='center' mt={16}>
                <PrimaryButton bg='black'>Show More</PrimaryButton>
            </Box>
        </Box>
    );
};

export default ReviewSection;