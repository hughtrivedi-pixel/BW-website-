import { lazy, useState, type ComponentType, type FunctionComponent } from "react";

type Loader = () => Promise<{ default: ComponentType<{ slug?: string }> }>;

export interface PageComponent extends FunctionComponent<{ slug?: string }> {
  /** File name in src/pages, used by the prerender script to preload the right code. */
  file: string;
  preload: () => Promise<void>;
}

/**
 * A page whose code is downloaded only when it is needed.
 * After preload() it renders straight away, which the prerender and hydration rely on.
 */
export function lazyPage(file: string, load: Loader): PageComponent {
  let loaded: ComponentType<{ slug?: string }> | undefined;
  const loadAndKeep: Loader = async () => {
    const module = await load();
    loaded = module.default;
    return module;
  };
  const Lazy = lazy(loadAndKeep);
  // Chosen once per visit to the page, so a later preload never remounts it.
  const Page = (props: { slug?: string }) => {
    const [Component] = useState(() => loaded ?? Lazy);
    return <Component {...props} />;
  };
  return Object.assign(Page, {
    file,
    preload: async () => {
      if (!loaded) await loadAndKeep();
    },
  });
}
