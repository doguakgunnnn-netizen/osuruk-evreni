
Games.kufluosuruk4 = {
    title: "Küflü Osuruk 4",
    start: "start",

    nodes: {
        start: {
            text: "FUAT ANIL AKIN: BİRİNİ SEÇ!",
            choices: [
                { label: "FUAT", next: "fuat" },
                { label: "AKIN", next: "akin" },
                { label: "ANIL", next: "anil" }
            ]
        },

        fuat: {
            text: "FUAT BAĞIRIYOR VE DELİRİYOR!",
            choices: [
                { label: "BAŞTAN BAŞLA", next: "start" }
            ]
        },

        akin: {
            text: "AKIN SİNİRLENDİ VE SENİ ÖLDÜRDÜ.",
            ending: "ÖLÜM SONU"
        },

        anil: {
            text: "TEDAVİ Mİ, AKIN MI?",
            choices: [
                { label: "TEDAVİ", next: "tedavi" },
                { label: "AKIN", next: "akin2" }
            ]
        },

        tedavi: {
            text: "İYİLEŞTİN! KÜFLÜ OSURUK HASTALIĞI GİTTİ!",
            choices: [
                { label: "DEVAM ET", next: "iyilestin" }
            ]
        },

        akin2: {
            text: "AKIN SENİ ÖLDÜRDÜ.",
            ending: "ÖLÜM SONU"
        },

        iyilestin: {
            text: "İYİLEŞTİN!",
            choices: [
                { label: "EV", next: "ev" },
                { label: "OKUL", next: "okul" },
                { label: "UYU", next: "uyu" },
                { label: "AKIN", next: "akin3" }
            ]
        },

        ev: {
            text: "EVE GİDİP UYUDUN.",
            ending: "İYİ SON 🏆",
            message: "DEVAMI İÇİN CREEPED OUT SERİSİNİ OYNA!"
        },

        okul: {
            text: "OKULDA SENİNLE ALAY ETTİLER.",
            ending: "GÜLÜNÇLÜKTEN ÖLDÜN"
        },

        uyu: {
            text: "UYUDUN.",
            ending: "DEVAM SONU",
            message: "DEVAMI İÇİN CREEPED OUT SERİSİNİ OYNA!"
        },

        akin3: {
            text: "AKIN SENİ ÖLDÜRDÜ.",
            ending: "ÖLÜM SONU"
        }
    }
};
