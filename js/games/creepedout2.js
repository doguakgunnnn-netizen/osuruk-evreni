
Games.creepedout2 = {
    title: "Creeped Out 2",
    start: "start",

    nodes: {
        start: {
            text: "UYANDIN!",
            choices: [
                { label: "KALK", next: "odaSec" },
                { label: "UYUMAYA DEVAM ET", next: "odaNe" }
            ]
        },

        odaSec: {
            text: "UYANDIN! NEREYE?",
            choices: [
                { label: "SALON", next: "salon" },
                { label: "HAP", next: "hapSonu" },
                { label: "BANYO", next: "banyo" },
                { label: "MUTFAK", next: "yanginSonu" },
                { label: "KORİDOR", next: "koridor" }
            ]
        },

        salon: {
            text: "SALONDASIN. NE YAPACAKSIN?",
            choices: [
                { label: "TV", next: "odaNe" },
                { label: "ÇEKMECE", next: "cekmece" },
                { label: "GERİ DÖN", next: "odaSec" }
            ]
        },

        cekmece: {
            text: "SİLAH BULDUN!",
            choices: [
                { label: "AL", next: "silahiAl" },
                { label: "ALMADAN DÖN", next: "salon" }
            ]
        },

        silahiAl: {
            text: "SİLAHI ALDIN.",
            choices: [
                { label: "GERİ KOY", next: "salon" },
                { label: "BANYOYA GİT VE AYNAYA ATEŞ ET", next: "aynaSonu" }
            ]
        },

        banyo: {
            text: "BANYODASIN.",
            choices: [
                { label: "AYNA", next: "kafasizSon" },
                { label: "SAKLAN", next: "odaSec" }
            ]
        },

        koridor: {
            text: "KORİDORDASIN.",
            choices: [
                { label: "DEVAM ET", next: "siyahBirSey" }
            ]
        },

        odaNe: {
            text: "ODA NE?!",
            choices: [
                { label: "DUR", next: "siyahBirSey" },
                { label: "KORKUYA TESLİM OL", next: "korkuSonu" }
            ]
        },

        siyahBirSey: {
            text: "SİYAH BİR ŞEY VAR!",
            choices: [
                { label: "KAÇ!", next: "hapSonu" },
                { label: "SİLAH KULLAN", next: "oldurmeSonu" }
            ]
        },

        hapSonu: {
            text: "HAP!",
            choices: [
                { label: "KALK", next: "odaSec" }
            ]
        },

        kafasizSon: {
            text: "AYNAYA BAKTIN!",
            ending: "KAFASIZ SON"
        },

        aynaSonu: {
            text: "AYNA SONU!",
            ending: "AYNA SONU"
        },

        yanginSonu: {
            text: "MUTFAKTA YANGIN ÇIKTI!",
            ending: "YANGIN SONU"
        },

        korkuSonu: {
            text: "KORKUYA TESLİM OLDUN!",
            ending: "KORKU SONU"
        },

        oldurmeSonu: {
            text: "ÖLDÜRME SONU!",
            ending: "ÖLDÜRME SONU"
        }
    }
};
