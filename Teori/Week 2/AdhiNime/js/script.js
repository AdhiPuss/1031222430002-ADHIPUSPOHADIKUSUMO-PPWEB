$(document).ready(function () {

    // ===== 1. FILTER GENRE + PENCARIAN (anime.html & genre.html) =====
    // Dua-duanya dijadikan satu fungsi supaya tidak saling menimpa.
    var genreAktif = "All";

    function tampilkan() {
        var kata = ($("#search").val() || "").toLowerCase();

        // semua kartu anime di halaman anime & halaman genre
        $(".anime-item, .genre-anime-card").each(function () {
            var judul = $(this).find("h3, h4").text().toLowerCase();

            var cocokGenre = (genreAktif == "All") || ($(this).data("genre").indexOf(genreAktif) > -1);
            var cocokJudul = judul.indexOf(kata) > -1;

            if (cocokGenre && cocokJudul) {
                $(this).show();
            } else {
                $(this).hide();
            }
        });
    }

    // klik tombol genre di halaman anime
    $(".anime-filter button").click(function () {
        genreAktif = $(this).data("genre");
        $(".anime-filter button").removeClass("filter-active");
        $(this).addClass("filter-active");
        tampilkan();
    });

    // ketik di kotak pencarian
    $("#search").keyup(tampilkan);

    // kalau klik 🔍 di header, kotak pencarian langsung aktif
    if (location.search == "?cari") {
        $("#search").focus();
    }

    // klik kartu genre di halaman genre
    $("#genre-list .genre-card").click(function (e) {
        e.preventDefault();
        genreAktif = $(this).data("genre");
        $("#genre-list .genre-card").removeClass("genre-active");
        $(this).addClass("genre-active");
        $("#genre-title").text("Anime " + genreAktif);
        tampilkan();
    });

    // tombol "Tampilkan semua" di halaman genre
    $("#show-all").click(function (e) {
        e.preventDefault();
        genreAktif = "All";
        $("#genre-list .genre-card").removeClass("genre-active");
        $("#genre-title").text("Semua Anime");
        tampilkan();
    });


    // ===== 2. URUTKAN (anime.html & latest.html) =====
    function urutkan(wadah, item, cara) {
        var daftar = $(item).get();

        daftar.sort(function (a, b) {
            if (cara == "az") {
                return $(a).find("h3").text().localeCompare($(b).find("h3").text());
            }
            if (cara == "rating") {
                return $(b).data("rating") - $(a).data("rating");
            }
            return $(a).data("no") - $(b).data("no");   // urutan awal
        });

        $(wadah).append(daftar);
    }

    $("#sort").change(function () {
        urutkan("#catalog", ".anime-item", $(this).val());
    });

    $("#latest-sort").change(function () {
        urutkan("#latest-grid", ".latest-card", $(this).val());
    });


    // ===== 3. TOMBOL "ADD TO LIST" =====
    $(".btn-list").click(function () {
        if ($(this).text() == "+ Add to List") {
            $(this).text("✓ Added");
        } else {
            $(this).text("+ Add to List");
        }
    });


    // ===== 4. "SELENGKAPNYA" DI HERO (index.html) =====
    $("#read-more").click(function (e) {
        e.preventDefault();
        $("#hero-more").slideToggle();

        if ($(this).text() == "Selengkapnya →") {
            $(this).text("Sembunyikan");
        } else {
            $(this).text("Selengkapnya →");
        }
    });


    // ===== 5. EDIT PROFIL (profil.html) =====
    $("#btn-edit").click(function () {
        $("#form-edit").slideToggle();
    });

    $("#btn-save").click(function () {
        var namaBaru = $("#input-nama").val();

        if (namaBaru == "") {
            alert("Nama tidak boleh kosong!");
        } else {
            $("#nama-profil").text(namaBaru);
            $("#form-edit").slideUp();
        }
    });

});