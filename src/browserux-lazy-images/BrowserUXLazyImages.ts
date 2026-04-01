/**
 * Custom Web Component <browserux-lazy-img>
 *
 * Lazy-loads an image with optional background color, loader indicator,
 * shadow DOM encapsulation, and responsive ratio-based layout.
 *
 * Supports custom loaders via slot, automatic or intersection-based loading,
 * and delay management for smoother image transitions.
 */

import { parseOptionalInt, parseDelay, isNumeric } from './utils';
import { ImageAttributes } from './types';

export class BrowserUXLazyImages extends HTMLElement {
  /** Tracks whether the image has already been loaded */
  private _hasLoaded = false;

  /** Determines if Shadow DOM is used (disabled via 'no-shadow' attribute) */
  private _useShadow: boolean;

  /** Intersection observer instance used for lazy loading */
  private observer?: IntersectionObserver;

  /** Reference to the <img> element in the rendered DOM */
  private img!: HTMLImageElement;

  constructor() {
    super();
    this._useShadow = !this.hasAttribute('no-shadow');
    if (this._useShadow) {
      this.attachShadow({ mode: 'open' });
    }
  }

  /**
   * Lifecycle hook: called when the component is added to the DOM.
   * Triggers the rendering and lazy-loading logic.
   */

  connectedCallback(): void {
    this.render();
    requestAnimationFrame(() => this.observe());
  }

  /**
   * Lifecycle hook: called when the component is removed from the DOM.
   * Cleans up the intersection observer.
   */

  disconnectedCallback(): void {
    this.observer?.disconnect();
  }

  /**
   * Parses and returns the component's attribute values as structured data.
   * 
   * @returns {ImageAttributes} Parsed attributes from the DOM.
   */

  private getAttributes(): ImageAttributes {
    const rawFetchPriority = this.getAttribute('fetch-priority');

    const fetchPriority: 'auto' | 'high' | 'low' =
      rawFetchPriority === 'high' || rawFetchPriority === 'low' || rawFetchPriority === 'auto'
        ? rawFetchPriority
        : 'auto';

    return {
      src: this.getAttribute('src'),
      alt: this.getAttribute('alt') || '',
      fetchPriority,
      width: parseOptionalInt(this.getAttribute('width')),
      height: parseOptionalInt(this.getAttribute('height')),
      background: this.getAttribute('background'),
      loaderColor: this.getAttribute('loader-color'),
      loaderDelay: parseDelay(this.getAttribute('loader-delay')),
      isResponsive: this.hasAttribute('responsive'),
    };
  }

  /**
   * Observes the component for visibility using IntersectionObserver,
   * and triggers `loadImage()` when visible.
   */

  private observe(): void {
    // Get the 'load-trigger' attribute, or fallback to 'auto' if not provided
    const trigger = this.getAttribute('load-trigger') || 'auto';

    // Default margin around the element's bounding box when checking visibility
    let rootMargin = '0px';

    // Default visibility threshold (0 = any pixel visible)
    let threshold = 0;

    if (trigger === 'visible') {
      threshold = 1.0;

    // If the trigger is a numeric string, convert it to pixels for rootMargin
    } else if (isNumeric(trigger)) {
      rootMargin = `${parseInt(trigger)}px`;
    }

    // Create a new IntersectionObserver instance
    this.observer = new IntersectionObserver(entries => {
      // Loop through all observed entries (should typically be only one: this element)
      for (const entry of entries) {
        // If the element is visible and hasn't loaded yet
        if (entry.isIntersecting && !this._hasLoaded) {
          this._hasLoaded = true;       // Mark image as loaded
          this.loadImage();             // Trigger the image loading logic
          this.observer?.disconnect();  // Stop observing once loaded
        }
      }

    // Pass in the configured margin and threshold to control when loading is triggered
    }, { rootMargin, threshold });

    // Start observing this custom element in the viewport
    this.observer.observe(this);
  }

  /**
   * Loads the image by setting its `src` and managing loader visibility
   * with respect to an optional delay.
   */

  private loadImage(): void {

    // Extract the image `src` and optional loading delay from the component's attributes
    const { src, loaderDelay } = this.getAttributes();

    // Choose the root element to work with: shadowRoot if used, otherwise the light DOM
    const root = this._useShadow ? this.shadowRoot! : this;

    // Select the loader element within the root (if present)
    const loader = root.querySelector('.loader') as HTMLElement | null;

    // Record the time when the loading process starts
    const start = Date.now();

    // Flag to prevent the `finish()` logic from running multiple times
    let hasFinished = false;

    // Ensure the <img> element reference exists before continuing
    if (!this.img) {
      console.warn('[lazy-images] Image reference is missing');
      return;
    }

    /**
     * Marks the image as loaded, applies transition classes,
     * and hides the loader after respecting the loader delay.
     */

    const finish = () => {
      // Exit early if already finished
      if (hasFinished) return;
      hasFinished = true;

      // Calculate how much time has passed since loading started
      const elapsed = Date.now() - start;

      // If the loaderDelay is longer than the elapsed time, wait the remaining time
      const wait = Math.max(0, loaderDelay - elapsed);

      // Delay the transition to give time for the loader to display if necessary
      setTimeout(() => {
        // Triggers CSS fade-in via `.loaded` class
        this.img.classList.add('loaded');

        // Hide loader after image is ready
        if (loader) loader.style.display = 'none';
      }, wait);
    };

    // If a `src` is defined, set it on the image element to trigger loading
    if (src) this.img.src = src;

    // If the image is already cached and complete, load instantly
    if (this.img.complete && this.img.naturalHeight !== 0) {
      finish();

    // Otherwise, set up onload/onerror callbacks
    } else {
      // Call finish() on successful load
      this.img.onload = finish;
      this.img.onerror = () => {
        console.error('[lazy-images] Failed to load image:', src);

        // Hide loader if load failed
        if (loader) loader.style.display = 'none';

        this.img.style.display = 'none';
        const fallback = this.createFallback();
        const wrapper = root.querySelector('.bux-lazy-images .ratio-wrapper');
        const alreadyFallback = wrapper?.querySelector('.fallback');
        if (!alreadyFallback) {
          wrapper?.appendChild(fallback);
        }
      };
    }
  }

  /**
   * Generates and renders the HTML structure and styles
   * for the component (image, loader, wrappers, etc.).
   */

  private render(): void {
    // Destructure image attributes (width, height, colors, etc.)
    const { width, height, background, loaderColor, alt, fetchPriority, isResponsive } = this.getAttributes();
    
    // Calculate the responsive aspect ratio (in %), or fall back to 16:9 (56.25%)
    const ratio = width && height ? (height / width) * 100 : 56.25;

    // Choose the DOM root: shadow DOM if enabled, or the light DOM otherwise
    const root = this._useShadow ? this.shadowRoot! : this;

    // Create and populate the <style> element with component-specific CSS
    const style = document.createElement('style');
    style.textContent = `
      .bux-lazy-images {
        background: ${background || 'transparent'};
        ${isResponsive ? 'width: 100%;' : width && height ? `width: ${width}px; height: ${height}px;` : ''}
        overflow: hidden;
        position: relative;
      }
      .bux-lazy-images .ratio-wrapper {
        ${isResponsive ? `width: 100%; padding-bottom: ${ratio}%;` : 'width: 100%; height: 100%;'}
        position: relative;
      }
      .bux-lazy-images .loader,
      .bux-lazy-images img {
        height: 100%;
        left: 0;
        object-fit: cover;
        position: absolute;
        top: 0;
        width: 100%;
      }
      .bux-lazy-images .loader {
        align-items: center;
        display: flex;
        justify-content: center;
        z-index: 2;
      }
      .bux-lazy-images img {
        opacity: 0;
        transition: opacity 0.4s ease-in-out;
        z-index: 1;
      }
      .bux-lazy-images img.loaded {
        opacity: 1;
      }
      .bux-lazy-images .fallback {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background: ${background || '#f0f0f0'};
        color: ${loaderColor || '#666'};
        font-size: inherit;
        text-align: center;
        padding: 1rem;
        z-index: 3;
      }

      .bux-lazy-images .fallback svg {
        width: 64px;
        height: 64px;
        margin-bottom: 0.5rem;
        fill: ${loaderColor || '#666'};
      }
        ::slotted(svg) {
          width: 64px;
          height: 64px;
          fill: ${loaderColor || '#666'};
          margin-bottom: 0.5rem;
        }
    `;

    // Create the outer wrapper for the lazy image container
    const wrapper = document.createElement('div');
    wrapper.className = 'bux-lazy-images';
    wrapper.setAttribute('role', 'img');
    wrapper.setAttribute('aria-label', alt || 'Image');
    if (this._useShadow) wrapper.setAttribute('part', 'wrapper');

    // Create a ratio-based inner wrapper to maintain aspect ratio
    const ratioWrapper = document.createElement('div');
    ratioWrapper.className = 'ratio-wrapper';
    if (this._useShadow) ratioWrapper.setAttribute('part', 'ratio');

    // Create the loader container
    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.setAttribute('role', 'status');
    loader.setAttribute('aria-label', 'Loading image');
    loader.setAttribute('aria-live', 'polite');

    // Check if the user has provided a custom loader via <slot name="loader">
    const hasCustomLoader = this.querySelector('[slot="loader"]') !== null;

    // If yes, create a <slot> and append it inside the loader
    if (hasCustomLoader) {
      const slot = document.createElement('slot');
      slot.name = 'loader';
      loader.appendChild(slot);

    // If not, fallback to default loader
    } else {
      loader.innerHTML = `
        <svg width="38" height="38" viewBox="0 0 38 38" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient x1="8.042%" y1="0%" x2="65.682%" y2="23.865%" id="a">
              <stop stop-color="${loaderColor}" stop-opacity="0" offset="0%"/>
              <stop stop-color="${loaderColor}" stop-opacity=".631" offset="63.146%"/>
              <stop stop-color="${loaderColor}" offset="100%"/>
            </linearGradient>
          </defs>
          <g fill="none" fill-rule="evenodd">
            <g transform="translate(1 1)">
              <path d="M36 18c0-9.94-8.06-18-18-18" stroke="url(#a)" stroke-width="2">
                <animateTransform attributeName="transform" type="rotate" from="0 18 18" to="360 18 18" dur="0.9s" repeatCount="indefinite"/>
              </path>
              <circle fill="${loaderColor}" cx="36" cy="18" r="1">
                <animateTransform attributeName="transform" type="rotate" from="0 18 18" to="360 18 18" dur="0.9s" repeatCount="indefinite"/>
              </circle>
            </g>
          </g>
        </svg>
      `;
    }

    // Create the <img> element and configure its attributes
    this.img = document.createElement('img');
    this.img.alt = alt;
    this.img.fetchPriority = fetchPriority;
    this.img.decoding = 'async';
    this.img.loading = 'lazy';
    if (this._useShadow) this.img.setAttribute('part', 'img');

    // Build the DOM tree: loader + img inside ratioWrapper, then inside wrapper
    ratioWrapper.appendChild(loader);
    ratioWrapper.appendChild(this.img);
    wrapper.appendChild(ratioWrapper);

    // Clear the root and append the new structure (style + wrapper)
    root.innerHTML = '';
    root.append(style, wrapper);
  }

  private createFallback(): HTMLElement {
    const fallback = document.createElement('div');
    fallback.className = 'fallback';
    fallback.innerHTML = `
      <slot name="fallback">
        <svg xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" text-rendering="geometricPrecision" image-rendering="optimizeQuality" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 512 420.94"><path fill-rule="nonzero" d="M7.6 0h496.8c4.2 0 7.6 3.27 7.6 7.29v406.36c0 4.02-3.4 7.29-7.6 7.29H7.6c-4.2 0-7.6-3.27-7.6-7.29V7.29C0 3.27 3.4 0 7.6 0zm187.57 109.29c4.71 0 9.15.87 13.29 2.58 4.19 1.73 7.95 4.27 11.26 7.58 3.29 3.29 5.8 6.98 7.51 11.05 1.72 4.07 2.57 8.44 2.57 13.07 0 4.75-.85 9.2-2.56 13.35-1.71 4.16-4.22 7.89-7.52 11.2l-.45.41c-3.21 3.15-6.81 5.53-10.76 7.17-4.16 1.72-8.61 2.58-13.34 2.58-4.74 0-9.21-.86-13.38-2.57-4.14-1.7-7.88-4.24-11.22-7.61-3.32-3.29-5.83-7.02-7.54-11.18-1.7-4.15-2.56-8.6-2.56-13.35 0-4.61.86-8.97 2.57-13.04 1.7-4.07 4.21-7.78 7.52-11.08 3.31-3.31 7.07-5.85 11.27-7.58 4.15-1.71 8.6-2.58 13.34-2.58zm7.53 16.59c-2.23-.93-4.75-1.4-7.53-1.4-2.81 0-5.34.47-7.58 1.39-2.24.93-4.34 2.37-6.29 4.32-1.93 1.93-3.35 3.99-4.26 6.16-.91 2.18-1.37 4.59-1.37 7.22 0 2.84.46 5.37 1.37 7.59.91 2.21 2.33 4.28 4.26 6.22l.03.06c1.89 1.91 3.97 3.34 6.22 4.26 2.24.92 4.78 1.38 7.62 1.38 2.81 0 5.34-.46 7.58-1.39 2.1-.86 4.05-2.17 5.84-3.91l.38-.4c1.94-1.94 3.36-4.01 4.27-6.22.91-2.22 1.37-4.75 1.37-7.59 0-2.61-.46-5.01-1.38-7.2-.9-2.2-2.33-4.25-4.26-6.18-1.94-1.95-4.04-3.39-6.27-4.31zM73.52 296.05h50.24l27.07-64.62c1.57-3.77 6-5.58 9.88-4.06a7.42 7.42 0 0 1 4.25 4.22l18.98 44.14h26.2l35.43-89.04c1.5-3.78 5.89-5.67 9.79-4.21a7.54 7.54 0 0 1 3.7 2.98l40.44 62.71 63.08-105.91c2.1-3.52 6.74-4.72 10.36-2.68a7.42 7.42 0 0 1 3.08 3.28l62.46 131.45V72.89H73.52v223.16zm364.96 12.45a7.332 7.332 0 0 1-1.4-2l-68.7-144.59-61.92 103.95a7.39 7.39 0 0 1-2.71 2.82c-3.55 2.15-8.23 1.09-10.44-2.36l-39.08-60.62-31.61 79.47c-.93 3.06-3.84 5.3-7.3 5.3h-36.43c-2.97-.01-5.79-1.72-7-4.55l-13.93-32.4-21.92 52.33c-1.03 2.87-3.86 4.94-7.17 4.94H73.52v37.24h364.96V308.5zM65.93 58.3h380.14c4.2 0 7.6 3.27 7.6 7.3v289.72c0 4.02-3.4 7.29-7.6 7.29H65.93c-4.2 0-7.6-3.27-7.6-7.29V65.6c0-4.03 3.4-7.3 7.6-7.3zm430.88-43.72H15.19v391.78h481.62V14.58z"/></svg>
      </slot>
      <div>Image not found</div>
    `;
    return fallback;
  }
  
}