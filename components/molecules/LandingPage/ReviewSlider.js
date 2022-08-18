import { StarIcon } from '@chakra-ui/icons';
import { Box, Divider, Flex, Image, Text, VStack } from '@chakra-ui/react';
import React from 'react';
import ReviewSliderTitle from '../../atoms/ReviewSliderTitle';
import TextBlock from '../../atoms/TextBlock';

const ReviewSlider = ({ image, sliderTitle, price, text, nameWithAddress }) => {
    return (
        <Flex align='center' backgroundSize='auto 100%' position='relative' zIndex={2} bg='white' gap={10} direction={{ base: 'column', lg: 'row' }}>
            <Image src={image?.src} alt='' boxSize='400px'></Image>
            <Flex px={10} direction='column' pb={10}>
                <VStack spacing={8} align='flex-start'>
                    <Box>
                        <ReviewSliderTitle>{sliderTitle}</ReviewSliderTitle>
                        <Text color='linkText.500' fontWeight={700}>{price}</Text>
                    </Box>
                    <Divider />
                    <Flex>
                        <StarIcon width={30} color='#ff7f0a' />
                        <StarIcon width={30} color='#ff7f0a' />
                        <StarIcon width={30} color='#ff7f0a' />
                        <StarIcon width={30} color='#ff7f0a' />
                        <StarIcon width={30} color='#FDF1E9' />
                    </Flex>
                    <TextBlock pt='0'>{text}</TextBlock>
                </VStack>
                <Text fontWeight={700} mt={8}>{nameWithAddress}</Text>
            </Flex>
        </Flex>
    );
};

export default ReviewSlider;