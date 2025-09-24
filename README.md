Caught myself doom-scrolling YouTube Shorts on my laptop and decided to fix the problem with code instead of willpower.
So, I built a Chrome extension that redirects me to LeetCode whenever I open Shorts.
Doesn’t work on browsers like Firefox yet.
A normal MutationObserver wasn’t enough since YouTube is a SPA (no full DOM reloads).
Ended up using onHistoryStateUpdated, onCompleted which YouTube fires internally on navigation. 
