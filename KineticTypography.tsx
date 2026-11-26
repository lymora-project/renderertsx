import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';

const {fontFamily} = loadFont('normal', {
  weights: ['500', '800'],
  subsets: ['latin'],
});

export type KineticTypographyProps = {
  readonly line1: string;
  readonly highlight: string;
  readonly line3: string;
  readonly tagline: string;
  readonly accent: string;
  readonly background: string;
};

// Opacity yang turun ke 0 di akhir sebuah Sequence (untuk crossfade antar scene).
const useExitOpacity = (fadeFrames: number) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return interpolate(
    frame,
    [durationInFrames - fadeFrames, durationInFrames],
    [1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
};

// Satu kata: naik dari bawah, fade in, dan blur menghilang.
const Word = ({
  text,
  delay,
  fontSize,
  color,
  weight = 800,
}: {
  readonly text: string;
  readonly delay: number;
  readonly fontSize: number;
  readonly color?: string;
  readonly weight?: number;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = spring({
    frame: frame - delay,
    fps,
    config: {damping: 200},
    durationInFrames: 24,
  });

  return (
    <span
      style={{
        display: 'inline-block',
        fontSize,
        fontWeight: weight,
        color,
        opacity: progress,
        translate: `0px ${interpolate(progress, [0, 1], [70, 0])}px`,
        filter: `blur(${interpolate(progress, [0, 1], [14, 0])}px)`,
      }}
    >
      {text}
    </span>
  );
};

// Kata kunci dengan garis aksen yang menyapu dari kiri ke kanan.
const Highlight = ({
  text,
  delay,
  fontSize,
  accent,
}: {
  readonly text: string;
  readonly delay: number;
  readonly fontSize: number;
  readonly accent: string;
}) => {
  const frame = useCurrentFrame();
  const bar = interpolate(frame, [delay + 10, delay + 32], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{position: 'relative', display: 'inline-block'}}>
      <Word text={text} delay={delay} fontSize={fontSize} color={accent} />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: -12,
          height: 18,
          borderRadius: 9,
          backgroundColor: accent,
          transformOrigin: 'left center',
          scale: `${bar} 1`,
        }}
      />
    </div>
  );
};

const HeadlineScene = ({
  line1,
  highlight,
  line3,
  accent,
}: Pick<KineticTypographyProps, 'line1' | 'highlight' | 'line3' | 'accent'>) => {
  const opacity = useExitOpacity(12);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        padding: '100px 80px',
        opacity,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 32,
          textAlign: 'center',
          fontFamily,
          color: '#ffffff',
          lineHeight: 1.05,
        }}
      >
        <Word text={line1} delay={0} fontSize={132} />
        <Highlight text={highlight} delay={8} fontSize={132} accent={accent} />
        <Word text={line3} delay={16} fontSize={132} />
      </div>
    </AbsoluteFill>
  );
};

// Tagline muncul huruf demi huruf.
const TaglineScene = ({
  tagline,
  accent,
}: Pick<KineticTypographyProps, 'tagline' | 'accent'>) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = tagline.split(' ');
  let charIndex = 0;

  const lineWidth = interpolate(frame, [30, 52], [0, 240], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        padding: '100px 80px',
        fontFamily,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 48,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            columnGap: 24,
            rowGap: 12,
            textAlign: 'center',
            color: '#ffffff',
            fontSize: 76,
            fontWeight: 500,
            lineHeight: 1.2,
          }}
        >
          {words.map((word, w) => (
            <span key={w} style={{display: 'inline-block'}}>
              {word.split('').map((char, c) => {
                const i = charIndex++;
                const p = spring({
                  frame: frame - i * 2,
                  fps,
                  config: {damping: 200},
                  durationInFrames: 18,
                });
                return (
                  <span
                    key={c}
                    style={{
                      display: 'inline-block',
                      opacity: p,
                      translate: `0px ${interpolate(p, [0, 1], [40, 0])}px`,
                    }}
                  >
                    {char}
                  </span>
                );
              })}
            </span>
          ))}
        </div>
        <div
          style={{
            width: lineWidth,
            height: 10,
            borderRadius: 5,
            backgroundColor: accent,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const KineticTypography = ({
  line1,
  highlight,
  line3,
  tagline,
  accent,
  background,
}: KineticTypographyProps) => {
  return (
    <AbsoluteFill style={{backgroundColor: background}}>
      <Sequence name="Headline" durationInFrames={110}>
        <HeadlineScene
          line1={line1}
          highlight={highlight}
          line3={line3}
          accent={accent}
        />
      </Sequence>
      <Sequence name="Tagline" from={100} durationInFrames={80}>
        <TaglineScene tagline={tagline} accent={accent} />
      </Sequence>
    </AbsoluteFill>
  );
};
