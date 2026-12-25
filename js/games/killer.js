
Games.killer = {
    title: "Osuruk: KILLER",
    start: "start",

    nodes: {
        start: {
            text: "HAPİSTESİN VE İSHALSİN.",
            choices: [
                { label: "A) TUVALET", next: "tuvalet" },
                { label: "B) MEGA KAÇIŞ PLANI", next: "kacis" }
            ]
        },

        tuvalet: {
            text: "POLİS SANA GÜLDÜ!",
            choices: [
                { label: "A) SİNİRLEN", next: "polis" },
                { label: "B) ALDIRMA", next: "eliniYikaSecim" }
            ]
        },

        eliniYikaSecim: {
            text: "ELİNİ YIKA?",
            choices: [
                { label: "A) ELİNİ YIKA", next: "yenidenBasla" },
                { label: "B) ELİNİ YIKAMA", next: "cringe" }
            ]
        },

        yenidenBasla: {
            text: "EN BAŞTAN BAŞLA. TUVALETİNİ BAŞARIYLA YAPTIN!",
            choices: [
                { label: "DEVAM ET", next: "start" }
            ]
        },

        cringe: {
            text: "CRINGE.",
            ending: "CRINGE SON"
        },

        kacis: {
            text: "TÜNEL KAZACAKSIN!",
            choices: [
                { label: "A) KLOZET", next: "polis" },
                { label: "B) POSTER", next: "poster" }
            ]
        },

        poster: {
            text: "POSTER",
            choices: [
                { label: "A) ARKADAŞ AL", next: "polis" },
                { label: "B) TEK GİT", next: "suikastci" }
            ]
        },

        suikastci: {
            text: "YOLDA SUİKASTÇI KIZA ÇARPTIN!",
            choices: [
                { label: "A) KIZI İT", next: "olum" },
                { label: "B) ÇIKMA TEKLİF ET", next: "evlilik" }
            ]
        },

        olum: {
            text: "KIZ SENİ ÖLDÜRDÜ!",
            ending: "ÖLÜM SONU"
        },

        evlilik: {
            text: "EVLENDİNİZ! POLİS KIZI ALDI!",
            choices: [
                { label: "A) HAYATI YAŞA", next: "iyiSon" },
                { label: "B) KIZI KURTARMAYA ÇALIŞ", next: "polis" }
            ]
        },

        iyiSon: {
            text: "HAYATI YAŞIYORSUN!",
            ending: "İYİ SON"
        },

        polis: {
            text: "POLİS!",
            choices: [
                { label: "MAHKEMEYE ÇIK", next: "mahkemeBaslangic" }
            ]
        },

        mahkemeBaslangic: {
            text: "MAHKEME SONUCU BEKLENİYOR...",
            action: "court"
        }
    }
};

Games.killer.resolveCourt = function () {
    const roll = Math.floor(Math.random() * 16) + 1;

    if (roll <= 8) {
        return {
            text: "ÖMÜR BOYU HAPİS!",
            ending: "HAPİS SONU"
        };
    }

    if (roll <= 10) {
        return {
            text: "EV HAPSİ!",
            ending: "EV HAPSİ SONU"
        };
    }

    if (roll <= 13) {
        return {
            text: "MAHKEME BİR KEZ DAHA YAPILIYOR!",
            next: "retry"
        };
    }

    if (roll <= 15) {
        return {
            text: "POLİS!",
            ending: "OYUN SONU"
        };
    }

    return {
        text: "HAPİSTE BİR SÜRE KALDIN, SONRA NORMAL HAYATINA DÖNDÜN.",
        ending: "NORMAL SON"
    };
};
