// ------------------------------------------------------------
// intialize relevant variables:
// ------------------------------------------------------------
var screenStatusTracking = {
    initialState:
        window.screen.width == window.innerWidth &&
            window.screen.height == window.innerHeight ? 'in_full_screen' : 'not_in_full_screen', events: []
};
var windowFocusTracking = {
    initialState:
        document.hasFocus() ? 'in_focus' : 'not_in_focus', events: []
};
var tabSwitchingTracking = { initialState: document.visibilityState, events: [] };

// ------------------------------------------------------------
// define event listeners:
// ------------------------------------------------------------
// track fullscreen changes:
document.addEventListener('fullscreenchange', function (event) {
    if (document.fullscreenElement) {
        console.log('Full-screen mode enabled');
        screenStatusTracking.events.push({ Fullscreen: 'enabled', time: new Date().getTime() })
    } else {
        console.log('Full-screen mode disabled');
        screenStatusTracking.events.push({ Fullscreen: 'disabled', time: new Date().getTime() })
    }
});

// indicate focus on the current window:
window.onblur = function () {
    console.log("Window lost focus");
    windowFocusTracking.events.push({ WindowFocus: 'lost', time: new Date().getTime() })
};

window.onfocus = function () {
    console.log("Window regained focus");
    windowFocusTracking.events.push({ WindowFocus: 'regained', time: new Date().getTime() })
};

// indicate tab switch (only within the same window):
function handleVisibilityChange() {
    if (document.hidden) {
        console.log("Tab is hidden");
        tabSwitchingTracking.events.push({ tabVisibility: 'hidden', time: new Date().getTime() })
    } else {
        console.log("Tab is visible");
        tabSwitchingTracking.events.push({ tabVisibility: 'visible', time: new Date().getTime() })
    }
}

document.addEventListener("visibilitychange", handleVisibilityChange, false);
