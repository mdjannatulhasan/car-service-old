import { Box, Button, HStack, Image, Link, Text } from '@chakra-ui/react';
import { PlusIcon } from '@heroicons/react/solid';
import React from 'react';
import AllServiceSliderTitle from '../../atoms/AllServiceSliderTitle';
import ToastBox from '../../atoms/ToastBox';

const SingleSlideAllService = ({ percent, imageIcon, sliderTitle, buttonTitle, price, color }) => {
    return (
        <Box bg='brand.200' p={6} _hover={{ boxShadow: '0 1px 3px 0 rgba(0,0,0,.1)' }}>
            <ToastBox color={color}>{percent}</ToastBox>
            <Image src={imageIcon?.src} alt='el-bil' p={2} my={6}></Image>
            <AllServiceSliderTitle>{sliderTitle}</AllServiceSliderTitle>
            <HStack mt={3} fontWeight={700}>
                <Link fontSize={18} color='linkText.500'>{buttonTitle}</Link> <Text textDecoration='line-through' color='blackAlpha.600' fontSize={14}>{price}</Text>
            </HStack>
            <Box mt={3} textAlign='end'>
                <Button bg='' color='blackAlpha.600' border='1px solid' borderColor='blackAlpha.600' p={3}>
                    <PlusIcon width={23} />
                </Button>
            </Box>
        </Box>
    );
};

export default SingleSlideAllService;