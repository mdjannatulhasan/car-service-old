import { Link } from '@chakra-ui/react';
import React from 'react';

const FooterLink = ({ children }) => {
    return (
        <Link color='#909ebb' _hover={{ color: '#b0bace' }}>
            {children}
        </Link>
    );
};

export default FooterLink;