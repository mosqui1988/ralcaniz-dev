// En una lista de posts: atenúa los ya leídos.
document.addEventListener('DOMContentLoaded', function () {
    try {
        var leidos = JSON.parse(localStorage.getItem('posts-leidos') || '[]');
        document.querySelectorAll('.post-entry').forEach(function (entry) {
            var link = entry.querySelector('.entry-link');
            if (link && leidos.indexOf(new URL(link.href).pathname) !== -1) {
                entry.classList.add('post-leido');
            }
        });
    } catch (e) {}
});
