import { Heading } from '@chakra-ui/react';
import React from 'react';

const ServiceSlideTitle = ({ children }) => {
    return (
        <Heading fontSize={30} color='white' pt={4}>{children}</Heading>
    );
};

export default ServiceSlideTitle;