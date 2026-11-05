// Header dan footer ditulis SEKALI di sini, otomatis dipasang ke semua halaman.
$(document).ready(function () {

    // ===== HEADER =====
    $("#header").html(`
        <header class="navbar">
            <div class="logo">AdhiNime</div>

            <nav id="menu">
                <a href="index.html">Home</a>
                <a href="anime.html">Anime</a>
                <a href="trending.html">Trending</a>
                <a href="latest.html">Latest</a>
                <a href="genre.html">Genre</a>
            </nav>

            <div class="nav-actions">
                <a href="anime.html?cari" title="Cari anime">🔍</a>
                <a href="profil.html" title="Profil">👤</a>
                <button id="menu-btn">☰</button>
            </div>
        </header>
    `);

    // ===== FOOTER =====
    $("#footer").html(`
        <footer>
            <div class="footer-logo">AdhiNime</div>
            <p>Your Anime, Your World.</p>
            <p>© 2026 AdhiNime. All rights reserved.</p>
        </footer>
    `);

    // ===== Tandai menu yang sedang dibuka =====
    var halaman = location.pathname.split("/").pop();
    if (halaman == "") {
        halaman = "index.html";
    }
    $("#menu a").each(function () {
        if ($(this).attr("href") == halaman) {
            $(this).addClass("active");
        }
    });

    // ===== Tombol menu ☰ untuk layar HP =====
    $("#menu-btn").click(function () {
        $("#menu").toggleClass("open");
    });
});