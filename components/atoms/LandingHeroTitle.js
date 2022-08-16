import { Heading } from '@chakra-ui/react';
import React from 'react';

const LandingHeroTitle = ({ children }) => {
    return (
        <Heading fontSize={{ sm: 44, lg: 60 }} lineHeight='1.1em'>
            {children}
        </Heading>
    );
};

export default LandingHeroTitle;