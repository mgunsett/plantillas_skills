// ─────────────────────────────────────────────────────────────
// Compacto de YouTube a todo el ancho, arriba de los reels por temporada
// (modelo C6 · Compacto + Temporadas del kit claro).
// Muestra la portada con el título grande y el play rojo; al tocarla carga el
// reproductor de youtube-nocookie con autoplay (YouTube no se carga antes).
// Datos: playerData.highlight = { youtubeId, title, eyebrow, source, season, cover, coverPos }
// ─────────────────────────────────────────────────────────────
import { useState } from 'react'
import { Box, Flex, Text, Image } from '@chakra-ui/react'
import { FaPlay } from 'react-icons/fa'
import { playerData } from '../../data/playerData'

const EASE = 'cubic-bezier(0.23, 1, 0.32, 1)'
const NAVY = '10,18,38' // azul noche de las sombras (mismo que las cards de temporadas)

export default function HighlightCompacto() {
  const hl = playerData.highlight
  const [playing, setPlaying] = useState(false)
  if (!hl?.youtubeId) return null

  const name = playerData.displayName

  return (
    <Box
      data-highlight
      position="relative"
      w="100%"
      overflow="hidden"
      bg={`rgb(${NAVY})`}
      borderRadius="6px"
      sx={{
        aspectRatio: { base: '4 / 5', md: '16 / 9' },
        // En pantallas bajas el 16:9 no pasa de ~74vh de alto
        '@media (min-width: 48em)': { maxHeight: 'calc(74 * var(--sv, 1vh))' },
      }}
    >
      {playing ? (
        <Box
          as="iframe"
          src={`https://www.youtube-nocookie.com/embed/${hl.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={`${hl.title} · ${name}`}
          border="none"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          position="absolute"
          inset={0}
          w="100%"
          h="100%"
        />
      ) : (
        <Box
          as="button"
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Reproducir ${hl.title}`}
          position="absolute"
          inset={0}
          w="100%"
          h="100%"
          textAlign="left"
          cursor="pointer"
          sx={{
            '.hl-img': { transition: `transform 0.9s ${EASE}` },
            '.hl-play': { transition: `transform 0.3s ${EASE}` },
            '@media (hover: hover) and (pointer: fine)': {
              '&:hover .hl-img': { transform: 'scale(1.03)' },
              '&:hover .hl-play': { transform: 'scale(1.08)' },
            },
            '&:focus-visible': { outline: '2px solid', outlineColor: 'brand.dorado', outlineOffset: '4px' },
          }}
        >
          <Image
            className="hl-img"
            src={hl.cover}
            alt=""
            position="absolute"
            inset={0}
            w="100%"
            h="100%"
            objectFit="cover"
            objectPosition={hl.coverPos || 'center'}
            loading="lazy"
          />
          {/* Sombra para leer el título: desde la izquierda en desktop, desde abajo en mobile */}
          <Box
            position="absolute"
            inset={0}
            sx={{
              background: `linear-gradient(0deg, rgb(${NAVY}) 0%, rgba(${NAVY},0.85) 48%, rgba(${NAVY},0.25) 78%, transparent)`,
              '@media (min-width: 48em)': {
                background: `linear-gradient(90deg, rgba(${NAVY},0.9) 0%, rgba(${NAVY},0.5) 38%, transparent 70%), linear-gradient(0deg, rgba(${NAVY},0.7), transparent 45%)`,
              },
            }}
          />

          {/* Etiquetas */}
          <Flex position="absolute" top={{ base: 5, md: 9 }} left={{ base: 5, md: 11 }} gap={2} zIndex={2}>
            <Text as="span" fontSize="10px" fontWeight="bold" letterSpacing="0.24em" textTransform="uppercase" color="white"
                  px="10px" py="7px" borderRadius="4px" bg="brand.dorado">
              YouTube
            </Text>
            {hl.source && (
              <Text as="span" fontSize="10px" fontWeight="bold" letterSpacing="0.24em" textTransform="uppercase" color="white"
                    px="10px" py="7px" borderRadius="4px" bg="whiteAlpha.200" border="1px solid" borderColor="whiteAlpha.300"
                    sx={{ backdropFilter: 'blur(8px)' }}>
                {hl.source}
              </Text>
            )}
          </Flex>

          {/* Título + play */}
          <Flex
            position="absolute"
            left={{ base: 5, md: 11 }}
            right={{ base: 5, md: 11 }}
            bottom={{ base: 6, md: 10 }}
            zIndex={2}
            direction={{ base: 'column', md: 'row' }}
            align={{ base: 'flex-start', md: 'flex-end' }}
            justify="space-between"
            gap={{ base: 5, md: 6 }}
            color="white"
          >
            <Box>
              <Text fontSize="11px" fontWeight="bold" letterSpacing="0.28em" textTransform="uppercase" color="#FF8A91">
                {hl.eyebrow || 'Compacto oficial'}
              </Text>
              <Text fontFamily="heading" fontWeight="bold" textTransform="uppercase" lineHeight={0.88} mt="10px" maxW="9ch"
                    fontSize={{ base: '44px', md: 'clamp(40px, 5vw, 76px)' }}>
                {hl.title}
              </Text>
              {hl.season && (
                <Text mt="14px" fontSize="13px" letterSpacing="0.08em" color="whiteAlpha.800">{hl.season}</Text>
              )}
            </Box>
            <Flex align="center" gap="14px" flexShrink={0} fontSize="12px" fontWeight="bold" letterSpacing="0.22em" textTransform="uppercase">
              <Flex
                className="hl-play"
                position="relative"
                boxSize={{ base: '64px', md: '84px' }}
                borderRadius="full"
                bg="brand.dorado"
                align="center"
                justify="center"
                boxShadow="0 18px 40px rgba(226,55,68,0.4)"
                _before={{ content: '""', position: 'absolute', inset: '-9px', borderRadius: 'full', border: '1px solid', borderColor: 'whiteAlpha.400' }}
              >
                <Box as={FaPlay} fontSize={{ base: '20px', md: '26px' }} ml="4px" />
              </Flex>
              Ver compacto
            </Flex>
          </Flex>
        </Box>
      )}
    </Box>
  )
}
