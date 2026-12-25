
Games.legend = {
    title: "Osuruk: LEGEND",
    start: "start",

    nodes: {
        start: {
            text: "RESTORANDASIN VE İSHALSİN.",
            choices: [
                { label: "A) OSSUR", next: "sicakSoguk" },
                { label: "B) TUVALET", next: "tuvalet" }
            ]
        },

        sicakSoguk: {
            text: "SICAK MI, SOĞUK MU?",
            choices: [
                { label: "SICAK", next: "yanmaSonu" },
                { label: "SOĞUK", next: "dondu" }
            ]
        },

        yanmaSonu: {
            text: "YANDAKİ YANARAK ÖLDÜ! POLİS!",
            ending: "KÖTÜ SON"
        },

        dondu: {
            text: "YANDAKİ DONDU!",
            choices: [
                { label: "HİÇBİR ŞEY YAPMA", next: "kovaladi" },
                { label: "DONAN ADAMIN BUZ HALİNİ PARÇALA", next: "polisSonu" }
            ]
        },

        kovaladi: {
            text: "RESTORANDAN ÇIKTIN, GARSON SENİ KOVALADI!",
            ending: "KÖTÜ SON"
        },

        tuvalet: {
            text: "NE YAPACAKSIN?",
            choices: [
                { label: "YERE YAP", next: "kiyafet" },
                { label: "KLOZETE YAP", next: "sil" }
            ]
        },

        kiyafet: {
            text: "ÇIPLAK MI, KIYAFETLİ Mİ?",
            choices: [
                { label: "ÇIPLAK", next: "mafiaSonu" },
                { label: "KIYAFETLİ", next: "mafyaGeldi" }
            ]
        },

        mafiaSonu: {
            text: "MAFYA GİRDİ! YERE YAPAN ADAMI VURDU!",
            ending: "KÖTÜ SON"
        },

        mafyaGeldi: {
            text: "MAFYA GELDİ, 'OTİSTİK' DEYİP GEÇTİ.",
            choices: [
                { label: "DEVAM ET", next: "kotuOldun" },
                { label: "MAFYA İLE AYNI KLOZETE GİR", next: "dovdu" }
            ]
        },

        kotuOldun: {
            text: "KÖTÜ OLDUN!",
            choices: [
                { label: "DOKTORA GİT", next: "doktor" },
                { label: "DEVAM ET", next: "bagirsakSonu" }
            ]
        },

        doktor: {
            text: "DOKTORA GİTTİN VE İYİLEŞTİN!",
            ending: "İYİ SON"
        },

        bagirsakSonu: {
            text: "BAĞIRSAĞIN PATLADI!",
            ending: "KÖTÜ SON"
        },

        dovdu: {
            text: "ÇIPLAK GİRDİN, ADAM SENİ DÖVDÜ!",
            ending: "KÖTÜ SON"
        },

        sil: {
            text: "KAKANI SİL?",
            choices: [
                { label: "SİL", next: "eliniYika" },
                { label: "SİLME", next: "cringe" }
            ]
        },

        cringe: {
            text: "CRINGE.",
            ending: "CRINGE SON"
        },

        eliniYika: {
            text: "ÇIKTIN! ELİNİ YIKA?",
            choices: [
                { label: "ELİNİ YIKA", next: "yikandi" },
                { label: "YIKAMA", next: "virusSonu" }
            ]
        },

        virusSonu: {
            text: "VİRÜS KAPTIN!",
            ending: "KÖTÜ SON"
        },

        yikandi: {
            text: "ELİNİ YIKADIN!",
            choices: [
                { label: "YEMEYE DEVAM ET", next: "start" },
                { label: "RESTORANDAN ÇIK", next: "yoldasin" }
            ]
        },

        yoldasin: {
            text: "YOLDASIN!",
            choices: [
                { label: "KOŞ", next: "kos" },
                { label: "YÜRÜ", next: "normalSon" }
            ]
        },

        normalSon: {
            text: "SIKICI HAYATINA DEVAM EDİYORSUN.",
            ending: "NORMAL SON"
        },

        kos: {
            text: "KOŞUYORSUN!",
            choices: [
                { label: "KUMARHANEYE GİT", next: "kumarhane" },
                { label: "EVE GİT", next: "hirsizlikSonu" }
            ]
        },

        yumrukSonu: {
            text: "YUMRUKLAR YÜZÜNDEN ÖLDÜN!",
            ending: "KÖTÜ SON"
        },

        hirsizlikSonu: {
            text: "HIRSIZLIK OLAYI! ÖLDÜRÜLDÜN.",
            ending: "KÖTÜ SON"
        },

        kumarhane: {
            text: "KUMARHANEDE NE YAPACAKSIN?",
            choices: [
                { label: "KUMAR OYNA", next: "sans" },
                { label: "MAFYAYLA KAPIŞ", next: "yumrukSonu" }
            ]
        },

        sans: {
            text: "ŞANSINI SEÇ!",
            choices: [
                { label: "1", next: "kaybettin" },
                { label: "2", next: "kaybettin" },
                { label: "3", next: "zengin" },
                { label: "4", next: "kaybettin" }
            ]
        },

        kaybettin: {
            text: "TÜM PARANI KAYBETTİN!",
            ending: "KÖTÜ SON"
        },

        zengin: {
            text: "ZENGİN OLDUN!",
            choices: [
                { label: "KUMARA DEVAM ET", next: "iflas" },
                { label: "EVE GİT", next: "kadin" }
            ]
        },

        iflas: {
            text: "İFLAS ETTİN!",
            ending: "KÖTÜ SON"
        },

        kadin: {
            text: "YOLDA BİR KADINA ÇARPTIN!",
            choices: [
                { label: "İT", next: "suikast" },
                { label: "TELEFON NUMARASINI AL", next: "evinde" }
            ]
        },

        suikast: {
            text: "SUİKAST! ÖLDÜN.",
            ending: "KÖTÜ SON"
        },

        evinde: {
            text: "ONUN EVİNDE TAKIL.",
            choices: [
                { label: "OSSUR", next: "sicakSogukEv" },
                { label: "DANS ET", next: "iyiSon" }
            ]
        },

        sicakSogukEv: {
            text: "SICAK MI, SOĞUK MU?",
            choices: [
                { label: "SOĞUK", next: "donmaHapis" },
                { label: "SICAK", next: "sicakSonrasi" }
            ]
        },

        donmaHapis: {
            text: "KADIN DONDU!",
            ending: "HAPİS SONU"
        },

        sicakSonrasi: {
            text: "KADIN SICAKTAN ÖLDÜ!",
            choices: [
                { label: "SAKLA", next: "iyiSon" },
                { label: "SAKLAMA", next: "kotuSon" }
            ]
        },

        iyiSon: {
            text: "BAŞARDIN!",
            ending: "İYİ SON"
        },

        kotuSon: {
            text: "YAKALANDIN!",
            ending: "KÖTÜ SON"
        },

        polisSonu: {
            text: "POLİS!",
            ending: "KÖTÜ SON"
        }
    }
};
