import { Heading } from '@chakra-ui/react';
import React from 'react';

const ReviewSliderTitle = ({ children }) => {
    return (
        <Heading as='h3' fontSize={30}>{children}</Heading>
    );
};

export default ReviewSliderTitle;