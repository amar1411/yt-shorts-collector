chrome.runtime.onInstalled.addListener(() => {
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {});
});

// YouTube refuses to play inside extension pages (embed error 152/153) and blocks
// framing of its Shorts pages. These rules give requests a normal Referer/Origin and
// drop the frame-blocking headers, only for frames/requests started by this extension.
async function setupRules() {
  const ext = chrome.runtime.id;
  const rules = [
    {
      id: 1, priority: 1,
      action: { type: 'modifyHeaders', requestHeaders: [{ header: 'Referer', operation: 'set', value: 'https://www.youtube.com/' }] },
      condition: { requestDomains: ['youtube.com'], resourceTypes: ['sub_frame'], initiatorDomains: [ext] }
    },
    {
      id: 2, priority: 1,
      action: { type: 'modifyHeaders', requestHeaders: [
        { header: 'Origin', operation: 'set', value: 'https://www.youtube.com' },
        { header: 'Referer', operation: 'set', value: 'https://www.youtube.com/' }
      ] },
      condition: { requestDomains: ['youtube.com'], resourceTypes: ['xmlhttprequest'], initiatorDomains: [ext] }
    },
    {
      id: 3, priority: 1,
      action: { type: 'modifyHeaders', responseHeaders: [
        { header: 'X-Frame-Options', operation: 'remove' },
        { header: 'Content-Security-Policy', operation: 'remove' }
      ] },
      condition: { requestDomains: ['youtube.com'], resourceTypes: ['sub_frame'], initiatorDomains: [ext] }
    }
  ];
  try {
    await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: [1, 2, 3], addRules: rules });
  } catch (e) { console.error('DNR rules failed', e); }
}
chrome.runtime.onInstalled.addListener(setupRules);
chrome.runtime.onStartup.addListener(setupRules);
setupRules();
