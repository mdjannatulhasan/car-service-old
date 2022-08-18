import { Box, Container, Grid, GridItem, Image } from '@chakra-ui/react';
import React from 'react';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionSubTitle from '../../components/atoms/SectionSubTitle';
import SectionTitle from '../../components/atoms/SectionTitle';
import brandServiceImg from './../../images/brandServiceImg.jpeg'

const BrandService = () => {
    return (
        <Box as='section' px={{ base: 5, lg: 0 }}>
            <Container maxW='container.2xl' px={0}>
                <Grid templateColumns={{ lg: 'repeat(12,1fr)' }} gap={10} alignItems='center'>
                    <GridItem colSpan={5} pl={{ lg: '90px' }}>
                        <SectionSubTitle>Service på alle merker</SectionSubTitle>
                        <SectionTitle>Vi tilbyr service på alle merker</SectionTitle>
                        <Box mt={20}>
                            <PrimaryButton>Les Mer</PrimaryButton>
                        </Box>
                    </GridItem>
                    <GridItem colSpan={7}>
                        <Image src={brandServiceImg?.src} boxSize='100%' alt=''></Image>
                    </GridItem>
                </Grid>
            </Container>
        </Box>
    );
};

export default BrandService;