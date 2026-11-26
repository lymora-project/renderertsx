import {Composition} from 'remotion';
import {KineticTypography} from './KineticTypography';

export const RemotionRoot = () => {
  return (
    <Composition
      id="KineticTypography"
      component={KineticTypography}
      durationInFrames={180}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        line1: 'Teks yang',
        highlight: 'bergerak',
        line3: 'dari kode',
        tagline: 'Dibuat dengan Remotion',
        accent: '#FACC15',
        background: '#0B1020',
      }}
    />
  );
};
