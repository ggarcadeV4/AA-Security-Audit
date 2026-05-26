// Analytics helper for tracking user events
const ANALYTICS_ENDPOINT = import.meta.env.VITE_ANALYTICS_ENDPOINT;
const WEBSITE_ID = import.meta.env.VITE_ANALYTICS_WEBSITE_ID;

export interface AnalyticsEvent {
  name: string;
  properties?: Record<string, string | number | boolean>;
}

/**
 * Track a custom event
 */
export function trackEvent(event: AnalyticsEvent): void {
  if (!ANALYTICS_ENDPOINT || !WEBSITE_ID) {
    console.warn('Analytics not configured');
    return;
  }

  // Send event to analytics endpoint — fail silently, never surface as a console error
  fetch(`${ANALYTICS_ENDPOINT}/api/event`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      website_id: WEBSITE_ID,
      event_name: event.name,
      event_data: event.properties || {},
      url: window.location.href,
      referrer: document.referrer,
      timestamp: new Date().toISOString(),
    }),
  }).catch(() => {
    // Analytics endpoint unavailable — suppress silently
  });
}

/**
 * Track CTA button click
 */
export function trackCTAClick(buttonName: string, location: string): void {
  trackEvent({
    name: 'cta_click',
    properties: {
      button_name: buttonName,
      location: location,
    },
  });
}

/**
 * Track configurator interaction
 */
export function trackConfiguratorEvent(
  action: string,
  component: string,
  value?: string | number
): void {
  trackEvent({
    name: 'configurator_interaction',
    properties: {
      action: action,
      component: component,
      value: value || '',
    },
  });
}

/**
 * Track gallery interaction
 */
export function trackGalleryView(imageName: string, index: number): void {
  trackEvent({
    name: 'gallery_view',
    properties: {
      image_name: imageName,
      image_index: index,
    },
  });
}

/**
 * Track video play
 */
export function trackVideoPlay(videoTitle: string, videoUrl: string): void {
  trackEvent({
    name: 'video_play',
    properties: {
      video_title: videoTitle,
      video_url: videoUrl,
    },
  });
}

/**
 * Track quote request
 */
export function trackQuoteRequest(
  cabinetType: string,
  estimatedPrice: number
): void {
  trackEvent({
    name: 'quote_request',
    properties: {
      cabinet_type: cabinetType,
      estimated_price: estimatedPrice,
    },
  });
}
