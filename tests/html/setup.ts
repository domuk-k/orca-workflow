import { Window } from "happy-dom";

const window = new Window({ url: "https://orca.invalid/" });
Object.assign(globalThis, {
  window,
  document: window.document,
  navigator: window.navigator,
  customElements: window.customElements,
  HTMLElement: window.HTMLElement,
  Node: window.Node,
  HTMLTextAreaElement: window.HTMLTextAreaElement,
  Event: window.Event,
  CustomEvent: window.CustomEvent,
  MouseEvent: window.MouseEvent,
  MutationObserver: window.MutationObserver,
  requestAnimationFrame: window.requestAnimationFrame.bind(window),
  cancelAnimationFrame: window.cancelAnimationFrame.bind(window),
  // happy-dom has no layout, so elements that size themselves get an observer that never fires.
  ResizeObserver: class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
  IS_REACT_ACT_ENVIRONMENT: true,
});
