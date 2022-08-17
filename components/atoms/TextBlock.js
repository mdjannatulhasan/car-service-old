import { Text } from '@chakra-ui/react';
import React from 'react';

const TextBlock = ({ children, pt, pb }) => {
    return (
        <Text fontSize={18} pt={pt || 5} pb={pb || 10} color='#586a8d'>
            {children}
        </Text>
    );
};

export default TextBlock;