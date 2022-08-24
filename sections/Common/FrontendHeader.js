import { Box, Button, Container, HStack, IconButton, Image, Link, Menu, MenuButton, MenuItem, MenuList } from '@chakra-ui/react';
import { MenuAlt1Icon } from '@heroicons/react/solid'
import React from 'react';
import fixbilLogo from './../../images/logo.png'

const FrontendHeader = () => {
    return (
        <Container maxW='container.2xl' borderBottom='1px solid' borderBottomColor='blackAlpha.200'>
            <HStack spacing={6} as='header' py={3}>
                <Menu>
                    <MenuButton><MenuAlt1Icon width={30} /></MenuButton>
                    <MenuList position='relative' zIndex={100}>
                        <MenuItem>Download</MenuItem>
                        <MenuItem>Create a Copy</MenuItem>
                        <MenuItem>Mark as Draft</MenuItem>
                        <MenuItem>Delete</MenuItem>
                        <MenuItem>Attend a Workshop</MenuItem>
                    </MenuList>
                </Menu>
                <Link href='/'><Image src={fixbilLogo?.src} alt='Fixbil Logo'></Image></Link>
            </HStack>
        </Container>
    );
};

export default FrontendHeader;