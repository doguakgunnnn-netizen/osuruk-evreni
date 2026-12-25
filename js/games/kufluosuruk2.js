
Games.kufluosuruk2 = {
    title: "Küflü Osuruk 2",
    start: "start",

    nodes: {
        start: {
            text: "KOKLADIN!",
            choices: [
                { label: "YETTİ", next: "kotuHissettin" },
                { label: "DAHA DA KOKLA", next: "kokuSonu" }
            ]
        },

        kotuHissettin: {
            text: "KÖTÜ HİSSETTİN!",
            choices: [
                { label: "EV", next: "evdeOldun" },
                { label: "HASTANE", next: "hastane" }
            ]
        },

        evdeOldun: {
            text: "EVDE GEBERDİN.",
            ending: "KÖTÜ SON"
        },

        hastane: {
            text: "KÜFLÜ OSURDUN!",
            choices: [
                { label: "KOKLAT", next: "travmaSonu1" },
                { label: "NORMAL DAVRAN", next: "normalDavran" },
                { label: "AĞLA", next: "travmaSonu2" }
            ]
        },

        travmaSonu1: {
            text: "TRAVMA SONU",
            ending: "TRAVMA SONU"
        },

        normalDavran: {
            text: "ODADAKİLER HASTALANDI!",
            choices: [
                { label: "KARANTİNAYA AL", next: "iyiSon1" },
                { label: "OKULA GİT", next: "iyiSon2" }
            ]
        },

        iyiSon1: {
            text: "ZOMBİ SALGINI!",
            ending: "İYİ SON 1 🏆",
            message: "Devamı için Küflü Osuruk 3: İyi Son 1'i oyna!"
        },

        iyiSon2: {
            text: "HERKES HASTALANDI!",
            ending: "İYİ SON 2 🏆",
            message: "Devamı için Küflü Osuruk 3: İyi Son 2'yi oyna!"
        },

        travmaSonu2: {
            text: "TRAVMA SONU",
            ending: "TRAVMA SONU"
        },

        kokuSonu: {
            text: "DAHA DA KOKLADIN!",
            ending: "KOKU SONU"
        }
    }
};
