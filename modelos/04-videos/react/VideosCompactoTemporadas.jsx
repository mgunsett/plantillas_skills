import { useRef, useEffect, useState } from 'react'
import { Box, Flex, Grid, Text, Image, AspectRatio, Portal } from '@chakra-ui/react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import { FaPlay, FaInstagram } from 'react-icons/fa'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { playerData } from '../../data/playerData'
import useScrubReveal from '../../hooks/useScrubReveal'
import HighlightCompacto from './HighlightCompacto'

gsap.registerPlugin(ScrollTrigger)

const MotionBox = motion(Box)

// Videos "Temporadas": cada video bajo su año gigante (en contorno) con el escudo
// del club. El primero (el más reciente) va relleno con el acento.
const vimeoSrc = (video, params) =>
  `https://player.vimeo.com/video/${video.vimeoId}?h=${video.vimeoHash}&${params}`

// Preview en hover (solo desktop con mouse): el iframe de Vimeo se monta al entrar
// en modo "background" (muteado, en loop, sin controles) y aparece con fade al cargar.
function HoverPreview({ video, active }) {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { if (!active) setLoaded(false) }, [active])
  if (!active) return null
  return (
    <Box
      as="iframe"
      src={vimeoSrc(video, 'background=1&autoplay=1&muted=1&loop=1&autopause=0&dnt=1')}
      title=""
      aria-hidden="true"
      tabIndex={-1}
      allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
      referrerPolicy="strict-origin-when-cross-origin"
      onLoad={() => setTimeout(() => setLoaded(true), 20)}
      position="absolute"
      top="50%"
      left={0}
      w="100%"
      border="none"
      pointerEvents="none"
      opacity={loaded ? 1 : 0}
      transition="opacity .25s ease"
      sx={{ aspectRatio: '9 / 16', transform: 'translateY(-50%)' }}
    />
  )
}

function SeasonVideo({ video, onOpen }) {
  const title = (video.fullTitle || video.title).split('|').pop().trim()
  const [hovered, setHovered] = useState(false)
  const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches
  return (
    <Box data-season role="group">
      <Flex align="flex-end" justify="space-between" pb={3} mb={{ base: 4, md: 5 }} borderBottom="1px solid" borderColor="brand.amberLight">
        <Text
          aria-hidden="true"
          fontFamily="heading"
          fontWeight="bold"
          fontSize={{ base: '72px', md: 'clamp(56px, 8vw, 124px)' }}
          lineHeight={0.78}
          color="transparent"
          sx={{ WebkitTextStroke: '1.5px var(--chakra-colors-brand-amber)' }}
          className="season-year"
        >
          '{video.year}
        </Text>
        <Box textAlign="right">
          {video.clubLogo && <Image src={video.clubLogo} alt={`Escudo de ${video.club}`} boxSize="40px" objectFit="contain" ml="auto" />}
          <Text mt={2} fontSize={{ base: '11px', md: '10px', lg: '11px' }} letterSpacing={{ base: '0.2em', md: '0.12em', lg: '0.2em' }} whiteSpace="nowrap" color="brand.gray" textTransform="uppercase">{video.club}</Text>
        </Box>
      </Flex>

      <Box
        as="button"
        type="button"
        onClick={() => onOpen(video)}
        onMouseEnter={() => video.vimeoId && canHover() && setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={`Ver ${title} (${video.club})`}
        position="relative"
        display="block"
        w="100%"
        overflow="hidden"
        bg="black"
        textAlign="left"
        sx={{
          aspectRatio: { base: '4 / 4.6', md: '4 / 5' },
          '&:focus-visible': { outline: '2px solid', outlineColor: 'brand.dorado', outlineOffset: '4px' },
          '@media (hover: hover) and (pointer: fine)': {
            '&:hover img.cover': { transform: 'scale(1.05)' },
            '&:hover .play': { transform: 'scale(1.1)' },
          },
        }}
      >
        <Image className="cover" src={video.cover || video.thumbnail} alt="" loading="lazy" w="100%" h="100%" objectFit="cover"
               transition="transform .6s cubic-bezier(0.23,1,0.32,1)" />
        {video.vimeoId && <HoverPreview video={video} active={hovered} />}
        <Box position="absolute" inset={0} bg="linear-gradient(transparent 50%, rgba(10,18,38,0.94))" />
        <Flex className="play" position="absolute" top={4} right={4} boxSize="54px" borderRadius="full" align="center" justify="center"
              bg="brand.amber" color="white" border="1.5px solid" borderColor="whiteAlpha.700"
              transition="transform .3s cubic-bezier(0.23,1,0.32,1)">
          <Box as={FaPlay} fontSize="16px" ml="3px" />
        </Flex>
        <Box position="absolute" left="18px" right="18px" bottom={4}>
          <Text fontFamily="heading" fontWeight="bold" fontSize="22px" textTransform="uppercase" lineHeight={1} color="white">{title}</Text>
          <Text mt={1} fontSize="12px" color="whiteAlpha.800" letterSpacing="0.06em">{video.league}</Text>
        </Box>
      </Box>
    </Box>
  )
}

export default function VideosSection() {
  const videos = playerData.videos
  const instagram = playerData.socialMedia?.find((s) => s.label === 'Instagram')

  const wrapRef = useRef(null)

  const [openVideo, setOpenVideo] = useState(null)

  const sectionRef = useRef(null)
  const headerRef = useRef(null)

  useScrubReveal(sectionRef, {
    elements: [{ ref: headerRef, fromVars: { y: 50, opacity: 0 }, vars: { y: 0, opacity: 1 } }],
    start: 'top 80%',
    end: 'top 40%',
  })

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: headerRef.current, start: 'top 85%', once: true },
        }
      )

      // Una sola entrada coordinada: primero el compacto y después las columnas de temporadas
      const cards = gsap.utils.toArray('[data-highlight], [data-season]', wrapRef.current)
      if (reduced) {
        gsap.set(cards, { autoAlpha: 1, y: 0 })
      } else {
        gsap.fromTo(
          cards,
          { y: 55, autoAlpha: 0, rotateX: 6, transformPerspective: 1200 },
          {
            y: 0,
            autoAlpha: 1,
            rotateX: 0,
            duration: 1.1,
            ease: 'power3.out',
            stagger: 0.12,
            scrollTrigger: { trigger: wrapRef.current, start: 'top 82%', once: true },
          }
        )
      }

    }, sectionRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!openVideo) return
    const onKey = (e) => e.key === 'Escape' && setOpenVideo(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openVideo])

  if (!videos.length) return null

  return (
    <Box
      as="section"
      id="videos"
      ref={sectionRef}
      position="relative"
            bg="brand.dark"
      px={{ base: 5, md: 12, lg: 16 }}
      pt={{ base: 20, md: '10%' }}
      pb={{ base: 12, md: '10%' }}
      overflow="hidden"
    >

      <Box maxW="1400px" mx="auto" position="relative" zIndex={1}>
        {/* ── Header ── */}
        <Flex ref={headerRef} align="flex-end" justify="space-between" gap={6} mb={{ base: 8, md: 12 }}>
          <Box>
            <Text fontFamily='mono' fontSize="11px" fontWeight="bold" color="brand.dorado" textTransform="uppercase" letterSpacing="0.28em">
              Highlights por temporada
            </Text>
            <Text as="h2" fontFamily='heading' fontWeight="bold" fontSize={{ base: '4xl', lg: '5xl' }} color="brand.amber" lineHeight={1}>
              Videos
            </Text>
          </Box>
          {playerData.highlight?.youtubeId && (
            <Flex display={{ base: 'none', md: 'flex' }} align="center" gap="10px" fontSize="11px" fontWeight="bold" letterSpacing="0.24em" textTransform="uppercase" color="brand.gray">
              <Box boxSize="8px" borderRadius="full" bg="brand.dorado" />
              Compacto en YouTube + reels
            </Flex>
          )}
        </Flex>

        {/* ── Temporadas: un video por año, con el escudo del club ── */}
        <Box ref={wrapRef}>
          {/* ── Compacto de YouTube ── */}
          <HighlightCompacto />

          {playerData.highlight?.youtubeId && (
            <Flex align="center" justify="space-between" gap={4} mt={{ base: 11, md: 16 }} mb={{ base: 5, md: 6 }}>
              <Flex align="center" gap="10px" fontSize="11px" fontWeight="bold" letterSpacing={{ base: '0.18em', md: '0.28em' }} textTransform="uppercase" color="brand.amber">
                <Box as={FaInstagram} fontSize="18px" color="brand.dorado" />
                Reels por temporada
              </Flex>
              {instagram && (
                <Box as="a" href={instagram.url} target="_blank" rel="noopener noreferrer" whiteSpace="nowrap"
                     fontSize="11px" fontWeight="bold" letterSpacing="0.22em" textTransform="uppercase" color="brand.dorado"
                     sx={{ '&:focus-visible': { outline: '2px solid', outlineColor: 'brand.dorado', outlineOffset: '3px' } }}>
                  {instagram.handle} →
                </Box>
              )}
            </Flex>
          )}

          {/* ── Temporadas: un video por año, con el escudo del club (en mobile, carrusel con snap) ── */}
          <Grid
            templateColumns={{ base: 'none', md: `repeat(${Math.min(videos.length, 3)}, 1fr)` }}
            gap={{ base: 3.5, md: 7 }}
            sx={{
              '& > [data-season]:first-of-type .season-year': { color: 'brand.amber', WebkitTextStroke: 0 },
              '@media (max-width: 47.99em)': {
                display: 'flex',
                overflowX: 'auto',
                scrollSnapType: 'x mandatory',
                scrollPaddingInline: '20px',
                mx: '-20px',
                px: '20px',
                scrollbarWidth: 'none',
                '&::-webkit-scrollbar': { display: 'none' },
                '& > [data-season]': { flex: '0 0 78%', minWidth: 0, scrollSnapAlign: 'start' },
              },
            }}
          >
            {videos.map((v) => (
              <SeasonVideo key={v.id} video={v} onOpen={setOpenVideo} />
            ))}
          </Grid>
        </Box>
      </Box>

      {/* ── Modal fullscreen (embed de Instagram), en un portal para quedar sobre el navbar ── */}
      <Portal>
      <AnimatePresence>
        {openVideo && (
          <MotionBox
            position="fixed"
            inset={0}
            zIndex={2000}
            bg="rgba(3,6,10,0.95)"
            backdropFilter="blur(12px)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            display="flex"
            alignItems="center"
            justifyContent="center"
            p={{ base: 4, md: 12 }}
            onClick={() => setOpenVideo(null)}
          >
            <Box
              as="button"
              type="button"
              position="absolute"
              top={{ base: 16, md: 14 }}
              right={{ base: 4, md: 60 }}
              zIndex={2100}
              aria-label="Cerrar video"
              borderRadius="full"
              p={1}
              bg="brand.bgRef"
              backdropFilter="blur(10px)"
              color="white"
              onClick={() => setOpenVideo(null)}
              transition="color 0.3s ease, transform 0.3s ease"
              _hover={{ color: 'brand.gray2', transform: 'rotate(90deg)' }}
            >
              <Box as={FiX} fontSize="32px" />
            </Box>
            <MotionBox
              w="100%"
              maxW={{ base: '100%', md: '420px' }}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              boxShadow="0 40px 120px rgba(0,0,0,0.7)"
              borderRadius="16px"
              overflow="hidden"
              bg="#000"
              mt={{ base: 0, md: '5%' }}
            >
              <AspectRatio ratio={openVideo.vimeoId ? 9 / 16 : { base: 9 / 16, md: 9 / 15 }}>
                <Box
                  as="iframe"
                  src={openVideo.vimeoId
                    ? vimeoSrc(openVideo, 'autoplay=1&autopause=0&player_id=0&app_id=58479')
                    : `https://www.instagram.com/reel/${openVideo.instagramId}/embed`}
                  title={openVideo.fullTitle}
                  border="none"
                  scrolling="no"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  w="100%"
                  h="100%"
                />
              </AspectRatio>
            </MotionBox>
          </MotionBox>
        )}
      </AnimatePresence>
      </Portal>
    </Box>
  )
}
