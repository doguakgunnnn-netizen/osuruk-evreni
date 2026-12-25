
Games.kufluosuruk3son1 = {
    title: "Küflü Osuruk 3: İyi Son 1",
    start: "start",

    nodes: {
        start: {
            text: "ZOMBİ SALGINI!",
            choices: [
                { label: "ÖL", next: "ol" },
                { label: "BEYİN YE", next: "guclendin" }
            ]
        },

        ol: {
            text: "NE OLACAKSIN?",
            choices: [
                { label: "VİRÜS", next: "guclendin" },
                { label: "CENNET", next: "cehennem" },
                { label: "CEHENNEM", next: "cehennem" }
            ]
        },

        guclendin: {
            text: "GÜÇLENDİN!",
            choices: [
                { label: "DEVAM ET", next: "osur" }
            ]
        },

        osur: {
            text: "OSUR!",
            choices: [
                { label: "NORMAL", next: "cennet" },
                { label: "KÜFLÜ", next: "yemek" }
            ]
        },

        cennet: {
            text: "CENNET",
            choices: [
                { label: "DEVAM ET", next: "cehennem" }
            ]
        },

        cehennem: {
            text: "CEHENNEM",
            choices: [
                { label: "OSUR", next: "herkesHasta" },
                { label: "KÜF", next: "yemek" }
            ]
        },

        herkesHasta: {
            text: "HERKES HASTA!",
            choices: [
                { label: "BAŞLANGIÇ B", next: "baslangicB" }
            ]
        },

        baslangicB: {
            text: "HERKES HASTA!",
            choices: [
                { label: "TUT", next: "cehennem" },
                { label: "OSUR", next: "secimB" }
            ]
        },

        secimB: {
            text: "SEÇİM",
            choices: [
                { label: "NARUTO", next: "kuf" },
                { label: "İTAÇHİ", next: "kuf" }
            ]
        },

        yemek: {
            text: "YEMEĞE YAPTIN!",
            choices: [
                { label: "DAHA FAZLA KÜF", next: "dahaFazlaKuf" },
                { label: "KOKLA", next: "iyiSon" }
            ]
        },

        dahaFazlaKuf: {
            text: "DAHA FAZLA KÜF",
            choices: [
                { label: "İTAÇHİ", next: "herkesHasta" },
                { label: "NARUTO", next: "herkesHasta" },
                { label: "OSUR", next: "osurDongusu" }
            ]
        },

        osurDongusu: {
            text: "OSURDUN! YİNE OSURDUN! YİNE OSURDUN! GÜÇLENDİN!",
            choices: [
                { label: "DEVAM ET", next: "osur" }
            ]
        },

        kuf: {
            text: "KÜF",
            choices: [
                { label: "YEMEĞE", next: "iyiSon" },
                { label: "DAHA FAZLA KÜF", next: "dahaFazlaKuf" }
            ]
        },

        iyiSon: {
            text: "KOKLADIN!",
            ending: "İYİ SON 🏆"
        }
    }
};
