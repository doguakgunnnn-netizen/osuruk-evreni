
Games.kufluosuruk3son2 = {
    title: "Küflü Osuruk 3: İyi Son 2",
    start: "start",

    nodes: {
        start: {
            text: "HERKES HASTA!",
            choices: [
                { label: "TUT", next: "cennet" },
                { label: "OSUR", next: "secim" }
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
                { label: "BAŞLANGIÇ A'YA GİT", next: "kuf" }
            ]
        },

        secim: {
            text: "SEÇİM",
            choices: [
                { label: "NARUTO", next: "kuf" },
                { label: "İTAÇHİ", next: "kuf" }
            ]
        },

        kuf: {
            text: "KÜF",
            choices: [
                { label: "YEMEĞE", next: "iyiSon" },
                { label: "DAHA FAZLA KÜF", next: "dahaFazlaKuf" }
            ]
        },

        dahaFazlaKuf: {
            text: "DAHA FAZLA KÜF",
            choices: [
                { label: "İTAÇHİ", next: "kuf" },
                { label: "NARUTO", next: "kuf" },
                { label: "OSUR", next: "osurDongusu" }
            ]
        },

        osurDongusu: {
            text: "OSURDUN! YİNE OSURDUN! YİNE OSURDUN! GÜÇLENDİN!",
            choices: [
                { label: "DEVAM ET", next: "osur" }
            ]
        },

        osur: {
            text: "OSUR!",
            choices: [
                { label: "NORMAL", next: "cennet" },
                { label: "KÜFLÜ", next: "kuf" }
            ]
        },

        iyiSon: {
            text: "KOKLADIN!",
            ending: "İYİ SON 🏆"
        }
    }
};
