import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

/**
 * Configuration centralisée de la carte Open Graph (1200×630 px).
 * Modifiez librement ces valeurs puis exécutez : npm run generate:og
 */
const OG_CONFIG = {
  name: 'Hugo Béquet',
  subtitle: 'Développeur Logiciel - BUT 3 Informatique',
  technologies: ['Python', 'C++', 'Java', 'Rust'],
  url: 'hbequet.github.io/portfolio',
  outputPath: 'public/og-image.png',
  dimensions: {
    width: 1200,
    height: 630,
  },
  // Charte graphique reprise de src/styles/global.css (mode sombre par défaut)
  colors: {
    bg: '#0b0d14',
    bgDeep: '#07080d',
    surface: '#11141c',
    borderSubtle: 'rgba(238, 240, 245, 0.09)',
    textPrimary: '#eef0f5',
    textSecondary: '#a3a9b8',
    textMuted: '#7a8296',
    accent: '#38bdf8',
    accentBorder: 'rgba(56, 189, 248, 0.28)',
  },
};

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const fontsDir = path.join(__dirname, 'fonts');

async function loadFonts() {
  const [sansRegular, sansSemiBold, monoRegular, monoMedium] = await Promise.all([
    readFile(path.join(fontsDir, 'IBMPlexSans-Regular.ttf')),
    readFile(path.join(fontsDir, 'IBMPlexSans-SemiBold.ttf')),
    readFile(path.join(fontsDir, 'IBMPlexMono-Regular.ttf')),
    readFile(path.join(fontsDir, 'IBMPlexMono-Medium.ttf')),
  ]);

  return [
    { name: 'IBM Plex Sans', data: sansRegular, weight: 400, style: 'normal' },
    { name: 'IBM Plex Sans', data: sansSemiBold, weight: 600, style: 'normal' },
    { name: 'IBM Plex Mono', data: monoRegular, weight: 400, style: 'normal' },
    { name: 'IBM Plex Mono', data: monoMedium, weight: 500, style: 'normal' },
  ];
}

function buildCardElement(config) {
  const { name, subtitle, technologies, url, dimensions, colors } = config;

  const techChildren = technologies.flatMap((tech, index) => {
    const item = {
      type: 'span',
      props: {
        style: {
          color: colors.textPrimary,
        },
        children: tech,
      },
    };

    if (index === 0) {
      return [item];
    }

    return [
      {
        type: 'span',
        props: {
          style: {
            color: colors.accent,
          },
          children: '•',
        },
      },
      item,
    ];
  });

  const cardWidth = dimensions.width - 128;
  const cardHeight = dimensions.height - 112;

  return {
    type: 'div',
    props: {
      style: {
        width: `${dimensions.width}px`,
        height: `${dimensions.height}px`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.bg,
        backgroundImage:
          'linear-gradient(to right, rgba(238, 240, 245, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(238, 240, 245, 0.03) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        fontFamily: 'IBM Plex Sans',
      },
      children: {
        type: 'div',
        props: {
          style: {
            width: `${cardWidth}px`,
            height: `${cardHeight}px`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: colors.surface,
            border: `1.5px solid ${colors.borderSubtle}`,
            borderRadius: '20px',
            boxSizing: 'border-box',
            padding: '44px 64px 36px 64px',
          },
          children: [
            // Espace supérieur pour équilibrer le pied de carte
            {
              type: 'div',
              props: {
                style: {
                  height: '16px',
                  display: 'flex',
                },
              },
            },
            // Bloc central
            {
              type: 'div',
              props: {
                style: {
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                },
                children: [
                  // Barre d'accent supérieure
                  {
                    type: 'div',
                    props: {
                      style: {
                        width: '56px',
                        height: '4px',
                        borderRadius: '2px',
                        backgroundColor: colors.accent,
                        marginBottom: '28px',
                      },
                    },
                  },
                  // Nom principal
                  {
                    type: 'div',
                    props: {
                      style: {
                        fontSize: '76px',
                        fontWeight: 600,
                        color: colors.textPrimary,
                        letterSpacing: '-0.025em',
                        lineHeight: 1.08,
                        marginBottom: '16px',
                        textAlign: 'center',
                      },
                      children: name,
                    },
                  },
                  // Sous-titre
                  {
                    type: 'div',
                    props: {
                      style: {
                        fontSize: '30px',
                        fontWeight: 400,
                        color: colors.textSecondary,
                        lineHeight: 1.35,
                        marginBottom: '38px',
                        textAlign: 'center',
                      },
                      children: subtitle,
                    },
                  },
                  // Pastille des technologies clés
                  {
                    type: 'div',
                    props: {
                      style: {
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '18px',
                        backgroundColor: colors.bgDeep,
                        border: `1.5px solid ${colors.accentBorder}`,
                        borderRadius: '12px',
                        padding: '14px 36px',
                        fontFamily: 'IBM Plex Mono',
                        fontSize: '22px',
                        fontWeight: 500,
                      },
                      children: techChildren,
                    },
                  },
                ],
              },
            },
            // URL discrète en pied de carte
            {
              type: 'div',
              props: {
                style: {
                  fontFamily: 'IBM Plex Mono',
                  fontSize: '16px',
                  fontWeight: 400,
                  color: colors.textMuted,
                },
                children: url,
              },
            },
          ],
        },
      },
    },
  };
}

async function generateOgImage() {
  const fonts = await loadFonts();
  const element = buildCardElement(OG_CONFIG);

  const svg = await satori(element, {
    width: OG_CONFIG.dimensions.width,
    height: OG_CONFIG.dimensions.height,
    fonts,
  });

  const resvg = new Resvg(svg, {
    fitTo: {
      mode: 'width',
      value: OG_CONFIG.dimensions.width,
    },
  });

  const pngBuffer = resvg.render().asPng();
  const outputAbsPath = path.resolve(projectRoot, OG_CONFIG.outputPath);

  await mkdir(path.dirname(outputAbsPath), { recursive: true });
  await writeFile(outputAbsPath, pngBuffer);

  console.log(
    `OG image generated: ${OG_CONFIG.outputPath} (${OG_CONFIG.dimensions.width}×${OG_CONFIG.dimensions.height}px, ${(pngBuffer.length / 1024).toFixed(1)} KB)`
  );
}

generateOgImage().catch((error) => {
  console.error('Failed to generate OG image:', error);
  process.exitCode = 1;
});
