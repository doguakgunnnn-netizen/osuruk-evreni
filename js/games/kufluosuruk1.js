
window.Games = window.Games || {};

Games.kufluosuruk1 = {
    title: "Küflü Osuruk 1",
    start: "start",

    nodes: {
        start: {
            text: "OSUR?",
            choices: [
                { label: "EVET", next: "evet" },
                { label: "HAYIR", next: "hayir" }
            ]
        },

        evet: {
            text: "NE YAPACAKSIN?",
            choices: [
                { label: "POŞETE 🚩1", next: "poset" },
                { label: "HAVAYA", next: "hava" }
            ]
        },

        poset: {
            text: "HANGİ POŞET?",
            choices: [
                { label: "KESE KAĞIDI", next: "kese" },
                { label: "PLASTİK POŞET", next: "plastik" }
            ]
        },

        kese: {
            text: "NE YAPACAKSIN?",
            choices: [
                { label: "ISIT", next: "isit" },
                { label: "SAL", next: "sal" }
            ]
        },

        isit: {
            text: "NERDE ISITACAKSIN?",
            choices: [
                { label: "FIRIN", next: "firin" },
                { label: "MİKRODALGA 🚩2", next: "mikrodalga" }
            ]
        },

        firin: {
            text: "FIRIN YANDI!",
            ending: "🚩1"
        },

        mikrodalga: {
            text: "NE YAPACAKSIN?",
            choices: [
                { label: "KOKLA", next: "kokudanOldun" },
                { label: "YEMEĞE KOY", next: "kufCikti" }
            ]
        },

        kokudanOldun: {
            text: "KOKUDAN ÖLDÜN",
            ending: "🚩2"
        },

        kufCikti: {
            text: "KÜF ÇIKTI!",
            choices: [
                { label: "YE", next: "igrencOldun" },
                { label: "OSUR", next: "kufluOsuruk" }
            ]
        },

        igrencOldun: {
            text: "İĞRENÇLİKTEN ÖLDÜN",
            ending: "🚩2"
        },

        kufluOsuruk: {
            text: "KÜFLÜ OSURUK!",
            choices: [
                { label: "YE", next: "oldun" },
                { label: "KOKLA", next: "iyiSon" }
            ]
        },

        oldun: {
            text: "ÖLDÜN",
            ending: "🚩2"
        },

        iyiSon: {
            text: "KOKLADIN!",
            ending: "İYİ SON 🏆"
        },

        sal: {
            text: "Az kokuyor.",
            ending: "🚩1"
        },

        plastik: {
            text: "BABAN ANLADI!",
            ending: "🚩1"
        },

        hava: {
            text: "BABAN ANLADI!",
            ending: "🚩1"
        },

        hayir: {
            text: "ÇOK TUTARAK ÖLDÜN",
            ending: "🚩1"
        }
    }
};
