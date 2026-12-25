
Games.creepedout1 = {
    title: "Creeped Out 1",
    start: "start",

    nodes: {
        start: {
            text: "UYANDIN!",
            choices: [
                { label: "A) KALK", next: "kalk" },
                { label: "B) UYUMAYA DEVAM ET", next: "uyumayaDevam" }
            ]
        },

        kalk: {
            text: "SİLAH BULDUN!",
            choices: [
                { label: "A) SİLAHI AL", next: "silahiAl" },
                { label: "B) SİLAHI ALMA", next: "silahiAlma" }
            ]
        },

        silahiAl: {
            text: "BANYODAN GARİP BİR SES GELİYOR...",
            choices: [
                { label: "A) BANYOYA GİR", next: "kafasizSon1" },
                { label: "B) BANYOYA GİRME", next: "arkanda" }
            ]
        },

        kafasizSon1: {
            text: "BANYODA TEHLİKELİ BİR ŞEY OLDU!",
            ending: "KAFASIZ SON"
        },

        arkanda: {
            text: "ARKANDA!",
            choices: [
                { label: "A) KOŞ", next: "kafasizSon2" },
                { label: "B) İNAT ET", next: "inatEt" }
            ]
        },

        kafasizSon2: {
            text: "KAÇAMADIN!",
            ending: "KAFASIZ SON"
        },

        inatEt: {
            text: "SİLAHINI ÇIKARDIN.",
            choices: [
                { label: "A) KULLAN", next: "oldurmeSonu" },
                { label: "B) YAKLAŞ (GİZLİ)", next: "agizsizSon" }
            ]
        },

        oldurmeSonu: {
            text: "ÖLDÜRME SONU!",
            ending: "ÖLDÜRME SONU"
        },

        agizsizSon: {
            text: "GİZLİ SEÇENEĞİ BULDUUN!",
            ending: "AĞIZSIZ SON"
        },

        silahiAlma: {
            text: "O GELDİ!",
            ending: "ÖLDÜN"
        },

        uyumayaDevam: {
            text: "O GELDİ!",
            ending: "ÖLDÜN"
        }
    }
};
