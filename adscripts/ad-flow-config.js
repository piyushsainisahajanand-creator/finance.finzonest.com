/* =============================================================================
 *  AD FLOW CONFIG  —  finance.finzonest.com
 *  ---------------------------------------------------------------------------
 *  Loader: disabled for every visitor and page.
 *  Footer links are excluded (no loader, no ads).
 *
 *  UTM (any ?utm_* tag):
 *    page load with the tag:        rewarded (no popup)
 *    mobile first 5 card clicks:    rewarded
 *    mobile later clicks:           destination directly
 *    desktop/laptop clicks:         destination directly
 *    Watch Ad popup: NEVER
 *
 *  Direct (no UTM):
 *    click: interstitial -> destination
 *    Watch Ad popup: NEVER
 * ========================================================================== */
window.SITE = window.SITE || {
  host: 'finance.finzonest.com',
  gamNetworkCode: '23390517171',
  adDomain: 'finzonest.com',
  adsEnabled: true,
  adFlowEnabled: true,

  adFlow: {
    rewardUnit: 'reward',
    interUnit: 'inter',
    /** Hide the full-page loader for UTM and direct visitors. */
    loaderEnabled: false,
    /** UTM: open the rewarded ad on load of a page whose URL has utm tags. */
    autoPlay: 'app-entry',
    /** UTM onclick rewards are available only on mobile devices. */
    appRewardMobileOnly: true,
    /** UTM: show rewarded ads only on the first N content clicks per session. */
    appRewardClicks: 5,
    interCountApp: 0,
    interCountDirect: 1,
    directLoaderMs: 0,
    appLoaderMs: 0,
    /** Content / game / play cards that run the click flow. */
    linkSelector:
      '.watchAdButton, .buttonContainer, .game-card, .subcat-card, .game-item, .game-item a, #gameArea, .PlayBtn, .MainHVR, [data-flow-link]',
    /** Clicks inside these never show loader or ads (footer, etc.). */
    excludeSelector:
      'footer, footer-component, .footer_bg, .footer-content, .footer-links, .footer-logo, .footer_text, #footer_line, #footer_content',
    timings: {
      gptWatchdog: 3000,
      rewardReady: 4000,
      appWait: 4000,
      interRender: 2500,
      interAppear: 1500,
      interDismiss: 15000,
    },
  },
};

window.SITE.adUnitPath = function adUnitPath(name) {
  return '/' + window.SITE.gamNetworkCode + '/' + window.SITE.adDomain + '_' + name;
};
