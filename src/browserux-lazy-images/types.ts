/**
 * Represents the valid values for the `load-trigger` attribute on the component.
 *
 * - `'auto'`     → The image loads as soon as the component is attached.
 * - `'visible'`  → The image loads only when fully visible in the viewport.
 * - `${number}`  → A numeric string (e.g., `'200'`) interpreted as a pixel offset from the viewport.
 */
export type LoadTrigger = 'auto' | 'visible' | `${number}`;

/**
 * Defines the structure of all image-related attributes parsed from the DOM.
 *
 * These attributes determine rendering logic, loader behavior, layout style,
 * and image loading configuration for the <browserux-lazy-img> component.
 */

export interface ImageAttributes {
  /** Image source URL (`<img src>`) */
  src: string | null;

  /** Alternative text for the image (`<img alt>`) */
  alt: string;

  /** fetch priority for the image (`<img fetchpriority>`) */
  fetchPriority: 'auto' | 'high' | 'low';

  /** Fixed width in pixels (used if not responsive) */
  width: number | null;

  /** Fixed height in pixels (used if not responsive) */
  height: number | null;

  /** Background color shown while loading (e.g., `#ccc` or `transparent`) */
  background: string | null;

  /** Loader color used for default spinner if no slot is provided */
  loaderColor: string | null;

  /** Minimum delay (in ms) before showing the loaded image */
  loaderDelay: number;

  /** Whether the layout should use responsive aspect-ratio behavior */
  isResponsive: boolean;
}