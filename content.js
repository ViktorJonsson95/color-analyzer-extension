/**
 * Function that walks the DOM and counts colors
 * Returns an array of objects: {color, percentage}
 */
function analyzeColors() {
    const colors = {};
    const allElements = document.querySelectorAll('*');

    allElements.forEach(el => {
        const style = getComputedStyle(el);
        const color = style.backgroundColor || style.color;
        if (color && color !== 'rgba(0, 0, 0, 0)' && color !== 'transparent') {
            colors[color] = (colors[color] || 0) + 1;
        }
    });

    const total = Object.values(colors).reduce((a, b) => a + b, 0);
    return Object.entries(colors).map(([color, count]) => ({
        color,
        percentage: ((count / total) * 100).toFixed(1)
    })).sort((a, b) => b.percentage - a.percentage);
}

// Listen for messages from the popup
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.action === 'analyzeColors') {
        sendResponse(analyzeColors());
    }
});
