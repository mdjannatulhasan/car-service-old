import { Text } from '@chakra-ui/react';
import React from 'react';

const SectionSubTitle = ({ color }) => {
    return (
        <Text color={color || 'inherit'} fontSize={{ base: 20, lg: 22 }} fontWeight={500} pb={2}>
            Utsett faktura uten renter
        </Text>
    );
};

export default SectionSubTitle;