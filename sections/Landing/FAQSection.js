import { AddIcon, MinusIcon } from '@chakra-ui/icons';
import { Accordion, AccordionButton, AccordionIcon, AccordionItem, AccordionPanel, Box, Container, Heading } from '@chakra-ui/react';
import React from 'react';
import TextBlock from '../../components/atoms/TextBlock';
import FAQSinngleItem from '../../components/molecules/LandingPage/FAQSinngleItem';

const FAQSection = () => {
    return (
        <Box bg='brand.200' py={10}>
            <Container maxW='container.xl'>
                <Accordion allowMultiple>
                    <FAQSinngleItem
                        query='Sed eget accumsan ipsum. Praesent dignissim?'
                        answer='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam euismod orci sed tristique placerat. Fusce in ligula urna. Fusce eget nunc et libero accumsan rutrum quis nec lectus. Quisque luctus sem nibh, quis ornare neque consectetur varius. Maecenas rhoncus consectetur rutrum.'
                    />
                    <FAQSinngleItem
                        query='After curabitur eu laoreet libero eget en vel odio?'
                        answer='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam euismod orci sed tristique placerat. Fusce in ligula urna. Fusce eget nunc et libero accumsan rutrum quis nec lectus. Quisque luctus sem nibh, quis ornare neque consectetur varius. Maecenas rhoncus consectetur rutrum.'
                    />
                    <FAQSinngleItem
                        query='A eget euismod dignissim, felis tortor mollis eros, non ultricies turpis eget leo?'
                        answer='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam euismod orci sed tristique placerat. Fusce in ligula urna. Fusce eget nunc et libero accumsan rutrum quis nec lectus. Quisque luctus sem nibh, quis ornare neque consectetur varius. Maecenas rhoncus consectetur rutrum.'
                    />
                    <FAQSinngleItem
                        query='Curabitur elementum eu metus ut consequat?'
                        answer='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam euismod orci sed tristique placerat. Fusce in ligula urna. Fusce eget nunc et libero accumsan rutrum quis nec lectus. Quisque luctus sem nibh, quis ornare neque consectetur varius. Maecenas rhoncus consectetur rutrum.'
                    />
                </Accordion>
            </Container>
        </Box>
    );
};

export default FAQSection;