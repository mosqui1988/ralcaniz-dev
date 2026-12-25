// En un post: lo marca como leído.
try {
    var leidos = JSON.parse(localStorage.getItem('posts-leidos') || '[]');
    var url = window.location.pathname;
    if (leidos.indexOf(url) === -1) {
        leidos.push(url);
        localStorage.setItem('posts-leidos', JSON.stringify(leidos));
    }
} catch (e) {}
