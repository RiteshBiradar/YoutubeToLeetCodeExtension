function redirectToLeetCode(tabId, url) {
    chrome.tabs.update(tabId, { url: "https://leetcode.com/problemset/" });
}

chrome.webNavigation.onHistoryStateUpdated.addListener(details => {
    if (details.url.includes("/shorts")) {
        redirectToLeetCode(details.tabId, details.url);
    }
}, { url: [{ hostContains: "youtube.com" }] });


chrome.webNavigation.onCompleted.addListener(details => {
    if (details.url.includes("/shorts")) {
        redirectToLeetCode(details.tabId, details.url);
    }
}, { url: [{ hostContains: "youtube.com" }] });
