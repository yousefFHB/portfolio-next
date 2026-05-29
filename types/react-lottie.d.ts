declare module "react-lottie" {
  import type { ComponentType } from "react";

  type LottieProps = {
    options: {
      loop?: boolean;
      autoplay?: boolean;
      animationData?: unknown;
      rendererSettings?: Record<string, unknown>;
    };
    height?: number | string;
    width?: number | string;
    isStopped?: boolean;
    isPaused?: boolean;
    eventListeners?: Array<{
      eventName: string;
      callback: () => void;
    }>;
  };

  const Lottie: ComponentType<LottieProps>;
  export default Lottie;
}
