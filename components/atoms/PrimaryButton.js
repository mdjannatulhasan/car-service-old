import { Link } from '@chakra-ui/react';
import { Link as nextLink } from 'next/link';
import React from 'react';

const PrimaryButton = ({ url, children }) => {
    return (
        <Link as={nextLink} href={url} bg='brand.500' px={8} py={3} fontSize={18} textTransform='uppercase' color='white' borderRadius={6} fontWeight={600} _hover={{ textDecoration: 'none' }}>
            {children}
        </Link>
    );
};

export default PrimaryButton;