import { Box, Flex, Text } from "@chakra-ui/react";

/** En el Portfolio sale de las constantes de Planes. */
export const FIRST_TALK = "Primera charla sin costo";

/** Punto verde + "Primera charla sin costo" (de planes/shared.jsx del Portfolio). */
export const FirstTalk = (props) => (
  <Flex align="center" gap={2.5} flexShrink={0} pb={1} {...props}>
    <Box w="7px" h="7px" borderRadius="full" bg="#3DDC84" boxShadow="0 0 0 4px rgba(61,220,132,0.18)" aria-hidden="true" />
    <Text fontFamily="space" fontSize="xs" fontWeight="600" letterSpacing="0.2em" textTransform="uppercase">
      {FIRST_TALK}
    </Text>
  </Flex>
);

/** Globo de diálogo beige con cola (de servicio/shared.jsx del Portfolio). */
export const Bubble = ({ children, tail = "left", ...props }) => (
  <Box
    position="relative"
    bg="beige"
    color="background"
    fontFamily="space"
    fontWeight="bold"
    fontSize={{ base: "xs", lg: "sm" }}
    lineHeight="1.35"
    px={{ base: 3, lg: 4 }}
    py={{ base: 2, lg: 2.5 }}
    borderRadius="xl"
    boxShadow="0 10px 30px rgba(0,0,0,0.3)"
    _before={{
      content: '""',
      position: "absolute",
      left: tail === "left" ? "-6px" : tail === "bottom" ? "28px" : "auto",
      right: tail === "right" ? "-6px" : "auto",
      bottom: tail === "bottom" ? "-6px" : "10px",
      w: "12px",
      h: "12px",
      bg: "beige",
      transform: "rotate(45deg)",
      borderRadius: "2px",
    }}
    {...props}
  >
    {children}
  </Box>
);
