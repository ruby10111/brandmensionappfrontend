import { toast as vanillaToast } from "react-hot-toast";

export function useToast() {
  const toast = (options) => {
    vanillaToast(options.description || options.title);
  };

  return { toast };
}
