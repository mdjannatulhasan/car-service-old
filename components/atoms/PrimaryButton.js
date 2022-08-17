import { Link } from '@chakra-ui/react';
import { Link as nextLink } from 'next/link';
import React from 'react';

const PrimaryButton = ({ url, children }) => {
    return (
        <Link as={nextLink} href={url} bg='brand.btn' px={8} py={5} fontSize={16} textTransform='uppercase' color='white' borderRadius={6} fontWeight={600} _hover={{ textDecoration: 'none', bg: 'brand.600' }}>
            {children}
        </Link>
    );
};

export default PrimaryButton;