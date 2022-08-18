import { Heading } from '@chakra-ui/react';
import React from 'react';

const LandingHeroTitle = ({ children }) => {
    return (
        <Heading fontSize={{ base: 40, lg: 60 }} lineHeight='1.1em'>
            {children}
        </Heading>
    );
};

export default LandingHeroTitle;