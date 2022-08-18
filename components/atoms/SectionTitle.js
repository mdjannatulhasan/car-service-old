import { Heading } from '@chakra-ui/react';
import React from 'react';

const SectionTitle = ({ children, color }) => {
    return (
        <Heading color={color} fontSize={{ base: '36px', lg: '48px' }}>
            {children}
        </Heading>
    );
};

export default SectionTitle;