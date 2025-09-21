declare module 'aos' {
  interface AosOptions {
    duration?: number;
    easing?: string;
    delay?: number;
    once?: boolean;
    mirror?: boolean;
    offset?: number;
    anchorPlacement?: string;
  }

  interface AOS {
    init(options?: AosOptions): void;
    refresh(): void;
  }

  const AOS: AOS;
  export = AOS;
}

declare global {
  interface Window {
    AOS: AOS;
  }
}