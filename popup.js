/**
 * When user clicks "Analyze Colors", send a message to the content script
 * to get color analysis of the current page.
 */


const cssColorToHex = (color) => {
    const nums = color.match(/\d+/g);
    if (!nums || nums.length < 3) return null;

    const [r, g, b] = nums.map(Number);
    return (
        '#' +
        [r, g, b]
            .map(v => v.toString(16).padStart(2, '0'))
            .join('')
    );
}

chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
    chrome.tabs.sendMessage(
        tabs[0].id,
        { action: 'analyzeColors' },
        response => {
            const container = document.getElementById('colorBars');
            container.innerHTML = '';

            if (!response || response.length === 0) {
                container.textContent = 'No colors found.';
                return;
            }

            response.forEach(c => {
                const row = document.createElement('div');
                row.style.display = 'flex';
                row.style.alignItems = 'center';
                row.style.gap = '6px';

                const bar = document.createElement('div');
                bar.className = 'color-bar';
                bar.style.width = c.percentage + '%';
                bar.style.backgroundColor = c.color;
                bar.style.border = '1px solid black';

                const text = document.createElement('span');
                text.textContent = cssColorToHex(c.color);
                text.style.fontSize = '12px';
                text.style.whiteSpace = 'nowrap';

                row.appendChild(bar);
                row.appendChild(text);
                container.appendChild(row);
            });
        }
    );
});


