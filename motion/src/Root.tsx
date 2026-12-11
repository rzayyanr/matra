import { Composition } from "remotion";
import { HeroStory } from "./HeroStory";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HeroStoryDesktop"
        component={HeroStory}
        durationInFrames={600}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ layout: "desktop" as const }}
      />
      <Composition
        id="HeroStoryMobile"
        component={HeroStory}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1350}
        defaultProps={{ layout: "mobile" as const }}
      />
    </>
  );
};
