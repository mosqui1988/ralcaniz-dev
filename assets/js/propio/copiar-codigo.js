// Botón «copiar» en los bloques de código (de footer.html de PaperMod). Los textos salen de i18n al compilar.
document.querySelectorAll('pre > code').forEach(function (codeblock) {
    var container = codeblock.parentNode.parentNode;
    var copybutton = document.createElement('button');
    copybutton.classList.add('copy-code');
    copybutton.innerHTML = {{ i18n "code_copy" | default "copy" | jsonify | safeJS }};

    function copyingDone() {
        copybutton.innerHTML = {{ i18n "code_copied" | default "copied!" | jsonify | safeJS }};
        setTimeout(function () {
            copybutton.innerHTML = {{ i18n "code_copy" | default "copy" | jsonify | safeJS }};
        }, 2000);
    }

    copybutton.addEventListener('click', function () {
        if ('clipboard' in navigator) {
            navigator.clipboard.writeText(codeblock.textContent);
            copyingDone();
            return;
        }
        var range = document.createRange();
        range.selectNodeContents(codeblock);
        var selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        try {
            document.execCommand('copy');
            copyingDone();
        } catch (e) { }
        selection.removeRange(range);
    });

    if (container.classList.contains("highlight")) {
        container.appendChild(copybutton);
    } else if (container.parentNode.firstChild == container) {
        // td con números de línea
    } else if (codeblock.parentNode.parentNode.parentNode.parentNode.parentNode.nodeName == "TABLE") {
        codeblock.parentNode.parentNode.parentNode.parentNode.parentNode.appendChild(copybutton);
    } else {
        codeblock.parentNode.appendChild(copybutton);
    }
});
