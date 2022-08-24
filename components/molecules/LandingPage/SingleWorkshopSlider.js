import { Box, Flex, Text } from '@chakra-ui/react';
import React from 'react';
import ServiceSlideTitle from '../../atoms/ServiceSlideTitle';
import imgPlaceholder from './../../../images/placeholder-playing-tennis.png';

const SingleWorkshopSlider = ({ svg, sliderItemTitle, sliderItemText }) => {
    return (
        <Box as={Flex} height='280px' alignItems='flex-end'>
            <Box width='100%' as={Flex} flexDirection='column' justifyContent='flex-end' height='220px' bgColor='brand.500' bgSize='cover' p={10} _hover={{ bg: `url(${imgPlaceholder.src})`, bgSize: 'cover', pt: 28, mt: 0, height: '280px', backgroundSize: 'auto 280px', backgroundPosition: 'center', cursor: 'pointer' }}>
                {svg}
                <ServiceSlideTitle>{sliderItemTitle}</ServiceSlideTitle>
                <Text color='white' pt={2} fontWeight={500}>{sliderItemText}</Text>
            </Box>
        </Box>
    );
};

export default SingleWorkshopSlider;