const btnReverse = document.getElementById('btnReverse');
const btnCopy = document.getElementById('btnCopy');
const inputText = document.getElementById('inputText');
const reversedText = document.getElementById('reversedText');
const copyFeedback = document.getElementById('copyFeedback');

btnReverse.addEventListener('click', function () {
    const original = inputText.value;
    const reversed = original.split('').reverse().join('');

    reversedText.textContent = reversed;

    if (reversed.length > 0) {
        btnCopy.classList.add('visible');
    } else {
        btnCopy.classList.remove('visible');
    }

    copyFeedback.classList.remove('show');
});

btnCopy.addEventListener('click', function () {
    const text = reversedText.textContent;
    if (!text) return;

    navigator.clipboard.writeText(text).then(function () {
        copyFeedback.classList.add('show');
        setTimeout(function () {
            copyFeedback.classList.remove('show');
        }, 2000);
    }).catch(function () {
        // Fallback for browsers that don't support clipboard API
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);

        copyFeedback.classList.add('show');
        setTimeout(function () {
            copyFeedback.classList.remove('show');
        }, 2000);
    });
});
