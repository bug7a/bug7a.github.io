/* Bismillah */

/*

texts.js - the website of Ozden Learn v0.1

THE LANGUAGES OF THE SITE (SITE_LANGUAGES) AND ITS TEXTS, English (the default) and Turkish: the two languages of the app.
The English text is the source; tools/check-languages.js finds a text that is missing or was forgotten. The numbers of a
release (the version, the sizes of the files) are in SITE_CONFIG (site.js), not here.
- The words are for somebody who has never written code. The names of the app are written as its own window writes them
  (ui/texts.js of the app); in Turkish the reader is "sen", as there.
- The texts whose name ends with "Before" are shown until the first release (SITE_CONFIG.isReleased: 0).
- The keys of nav are the keys of the sections too (SITE_CONFIG.navSections). The keys of projects.names are the keys of
  the lessons (PROJECTS in js/sections.js), their drawings are images/projects/<key>.svg.

Started Date: December 2026
Webpage: https://bug7a.github.io/ozden-learn/

Copyright 2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

// In the order of the menu. code: the address (?lang=tr) and the key of SITE_TEXTS; name: in the menu, shortName: on the
// button of the header; htmlLang: <html lang>; hreflang: for the search engines
const SITE_LANGUAGES = [
    { code: "en", name: "English", shortName: "English", htmlLang: "en", hreflang: "en", locale: "en_US" },
    { code: "tr", name: "Türkçe", shortName: "Türkçe", htmlLang: "tr", hreflang: "tr", locale: "tr_TR" },
];

const SITE_TEXTS = {

    en: {
        pageTitle: "Ozden Learn – learn to write code by making small projects",
        metaDescription: "Learn to write code in your browser, for free: sixteen small projects, from Hello world to a snake game, with the page you make running beside your code. For people who have never written code. No account, nothing to install. In English and Turkish.",
        nav: { projects: "Projects", own: "Your own", download: "Download", downloadBefore: "Where it runs", source: "GitHub", sourceHint: "The source code on GitHub", language: "Language", menu: "Sections" },

        hero: {
            title: "Write your first code and see it run",
            text: "Free lessons for people who have never written code. You make sixteen small projects, from a button that says hello to a snake game, and your page runs beside your code while you type.",
            start: "Start in the browser",
            narrow: "The lessons need a wider screen: open this page on a computer or a tablet.",
            downloadFor: "Download for {system}",
            download: "Download",
            demo: "See the live demo",
            meta: "No account, nothing to install · Or as a desktop app: version {version}, free and open source",
            metaBefore: "No account, nothing to install · The desktop app is on its way",
        },

        why: {
            label: "Why Ozden Learn",
            items: [
                { icon: "eye", title: "You see it at once", text: "What you write is on your page a moment later. There is nothing to set up before the first line." },
                { icon: "done", title: "It looks at your page", text: "A step is done when the page does what it should. Your names and your way may be your own." },
                { icon: "lock", title: "It stays with you", text: "No account and no telemetry. What you write stays on your computer, in the browser too." },
                { icon: "globe", title: "Nothing to install", text: "Start in your browser with one click. The desktop app is about 6 MB on a Mac and works without the internet." },
            ],
        },

        demo: {
            label: "Live demo",
            note: "The real window of the app. What you write in this demo is gone when you leave the page; in the browser version it is kept.",
            click: "Click to try it",
            open: "Go on in the browser version",
            narrow: "On a narrow screen this is only a picture: the window needs a wider one.",
            scenes: "What the demo shows",
            sceneNames: { lesson: "A lesson", game: "The snake game", projects: "The projects", own: "Your own page" },
            tries: {
                lesson: "Try it: drag the number 300 in the code to the right, until 50 px are left between the dice.",
                game: "Try it: click the page of the snake, then play with the arrow keys.",
                projects: "Try it: choose a project from the list. Its finished page runs at once.",
                own: "Try it: choose a piece at the left, and its lines come into your code.",
            },
            themes: "Colors of the page and the demo",
            themeNames: { light: "Light", dark: "Dark" },
        },

        idea: {
            title: "A number in the code is a measure on the page",
            intro: "What does left: 240 mean? You see it: every number is drawn on your page in the same color. Drag the number, and the thing moves with it.",
            comment: "// The die",
            figure: "Four numbers of the code, and the same four measures on the page of a die",
        },

        projects: {
            title: "Sixteen projects, each a little further than the last",
            intro: "89 small steps in all. You can start with any project: click one, and its lesson opens in your browser.",
            open: "{title}: open the lesson",
            names: {
                hello: { title: "Hello world", text: "A button and a text box" },
                table: { title: "Multiplication table", text: "The same work, ten times" },
                calculator: { title: "Calculator", text: "Functions, numbers and texts" },
                dice: { title: "Dice", text: "Pictures and random numbers" },
                "tic-tac-toe": { title: "Tic-tac-toe", text: "Whose turn is it?" },
                counter: { title: "Counter", text: "Code that runs every second" },
                clock: { title: "Wall clock", text: "The time and the angles" },
                stopwatch: { title: "Stopwatch", text: "Start and stop" },
                "math-game": { title: "Math game", text: "Ask, then check the answer" },
                colors: { title: "Color dictionary", text: "Search in a list" },
                letters: { title: "Letter counter", text: "The length of a text" },
                average: { title: "Grade average", text: "A list that grows" },
                password: { title: "Password maker", text: "A function that gives an answer" },
                rocket: { title: "Drive the rocket", text: "The keys of the keyboard" },
                search: { title: "Searchable list", text: "To show and to hide" },
                snake: { title: "Snake", text: "Everything together" },
            },
        },

        help: {
            title: "When you are stuck",
            intro: "Everybody makes mistakes while learning. The app helps without giving the answer away.",
            items: [
                { icon: "alert", title: "Mistakes in plain words", text: "A mistake is told under the line it is in, in words you know, not in the words of a browser." },
                { icon: "ruler", title: "What it sees now", text: "Not \"wrong\", but \"now 25 px\": a check says what it has measured on your page." },
                { icon: "bulb", title: "Hints before the solution", text: "Every step has hints. The solution comes last, and only when you ask for it." },
                { icon: "repeat", title: "A loop that never ends", text: "It is stopped for you, and you see the values it had." },
                { icon: "book", title: "A handbook for the words", text: "38 short pages. Press F1 on a word in your code: what it does, with an example that runs." },
                { icon: "letters", title: "Easy to read", text: "Light or dark, three sizes of text, in English or Turkish: the steps, the messages and the comments in the code." },
            ],
        },

        own: {
            title: "Then make your own",
            intro: "Start with an empty page, or with a copy of a project you have finished.",
            items: [
                { icon: "pieces", title: "Ready pieces", text: "A button, a picture, a condition, a repeat: choose one, and its few lines go into your code, where you change them." },
                { icon: "list", title: "What is on the page", text: "Every object with its four numbers, in a list. Point at one to see its measures, click it to go to its line." },
                { icon: "image", title: "Your own pictures", text: "Add a photo or a drawing from your computer, and use it by its name." },
                { icon: "file", title: "One file to share", text: "Save your page as one file, with its pictures inside. It opens in any browser, on any computer." },
                { icon: "code", title: "Real JavaScript", text: "Variables, functions, conditions, loops and lists: what you learn here goes with you to any other tool." },
                { icon: "copy", title: "Nothing to lose", text: "Your code saves itself while you type, and every change can be undone." },
            ],
        },

        privacy: {
            title: "Nothing to sign up for",
            intro: "The app never asks who you are, so a child can use it without giving a name or an e-mail address.",
            items: [
                { title: "Kept on your computer", text: "In the app your code and your pictures are in one folder. In the browser they are in its storage for this site. Delete them there, and nothing is left." },
                { title: "Nothing is sent", text: "No telemetry, no ads, no news. The desktop app connects to nothing. In the browser only the page itself is loaded, from GitHub, which sees that visit as every website does." },
                { title: "A closed frame", text: "The page you make runs in a frame of its own. Its code reaches neither your files nor the network." },
                { title: "Open source", text: "What the app does can be read by everybody, under the Apache License 2.0." },
            ],
            itemsBefore: { openSource: "What the app does will be open to read for everybody at the first release, under the Apache License 2.0." },
        },

        download: {
            title: "Download",
            titleBefore: "In your browser today",
            intro: "Free, for macOS, Windows and Linux. Version {version}.",
            introBefore: "The desktop app is being prepared: there is nothing to download yet. It will be free and open source, for macOS, Windows and Linux.",
            keep: "In the browser your code is kept on this computer, in this browser. Clearing the data of the browser deletes it, and Safari may do that by itself after a week without a visit. So save your work as a file now and then (Settings → Save all my work as a file). The same file opens in the desktop app.",
            systems: { mac: "macOS", windows: "Windows", linux: "Linux" },
            states: [
                { title: "In the browser", text: "Ready. Every step was tried in Chrome, Firefox and Safari, on a computer." },
                { title: "macOS", text: "All the lessons were tried in the window, on a Mac with Apple Silicon. macOS 12.3 or newer." },
                { title: "Windows 11", text: "Checked in a real window, change by change, together with its installer." },
                { title: "Linux", text: "It will have its files too, but nobody has tried the app there yet." },
            ],
            files: {
                macArm: "Apple Silicon",
                macIntel: "Intel",
                windowsSetup: "Installer",
                windowsMsi: "Windows Installer package",
                linuxDeb: "Debian package",
                linuxRpm: "RPM package",
                linuxAppImage: "AppImage",
            },
            notes: {
                mac: "For macOS 12.3 or newer. The app is not signed with a certificate yet, so macOS asks once: when it says that the app can not be opened, open System Settings → Privacy & Security and press Open Anyway.",
                windows: "The setup files are not signed with a certificate yet: when SmartScreen says \"Windows protected your PC\", press More info, then Run anyway.",
                linux: "The Debian package was installed and started on Ubuntu 22.04 and 24.04; nobody has gone through the lessons on Linux yet. The AppImage carries its own WebKitGTK, so it is larger; give it the right to run: chmod +x Ozden*.AppImage",
            },
            allVersions: "All the versions and their notes, on GitHub",
            sourceTitle: "Or build it from the source",
            sourceText: "With Rust 1.90 or newer, a C compiler and the Tauri CLI:",
            sourceComment: "# the installer of this system, in target/release/bundle/",
            copy: "Copy the commands",
            copied: "Copied",
        },

        made: {
            title: "Made with",
            intro: "The pages you make in the lessons, the window of the app and this site are all written with the same small library.",
            items: [
                { name: "basic.js", text: "The library you learn with: a button on the page is one line of JavaScript." },
                { name: "OzdenUI", text: "The components of the window: the code editor, the lists, the menus, the buttons." },
                { name: "OzdenUI for Tauri", text: "The template of a desktop app like this one. Start your own app from it." },
                { name: "OzdenUI skill", text: "Teaches your AI coding tool (Claude Code, Codex, Cursor...) to build interfaces with OzdenUI." },
                { name: "Tauri and Rust", text: "The desktop app around the window." },
            ],
        },

        footer: {
            author: "Made by Buğra Özden",
            claude: "Developed with the help of Claude Code (Anthropic)",
            license: "Apache License 2.0",
            source: "Source code",
            family: "The same family:",
            database: "Ozden DB, a database editor",
            transfer: "Ozden FTP, a file transfer client",
        },
    },

    tr: {
        pageTitle: "Ozden Learn – küçük projeler yaparak kod yazmayı öğren",
        metaDescription: "Tarayıcında ücretsiz kod yazmayı öğren: Merhaba dünya'dan yılan oyununa on altı küçük proje, yaptığın sayfa kodunun yanında çalışır. Hiç kod yazmamış olanlar için. Hesap ve kurulum gerekmez. Türkçe ve İngilizce.",
        nav: { projects: "Projeler", own: "Kendi projen", download: "İndir", downloadBefore: "Nerede çalışır", source: "GitHub", sourceHint: "GitHub'da kaynak kod", language: "Dil", menu: "Bölümler" },

        hero: {
            title: "İlk kodunu yaz, çalıştığını gör",
            text: "Hiç kod yazmamış olanlar için ücretsiz dersler. Merhaba diyen bir düğmeden yılan oyununa on altı küçük proje yaparsın; sen yazarken sayfan kodunun yanında çalışır.",
            start: "Tarayıcıda başla",
            narrow: "Dersler daha geniş bir ekran ister: bu sayfayı bir bilgisayarda ya da tablette aç.",
            downloadFor: "{system} için indir",
            download: "İndir",
            demo: "Canlı demoyu gör",
            meta: "Hesap yok, kurulum gerekmez · Masaüstü uygulaması da var: sürüm {version}, ücretsiz ve açık kaynak",
            metaBefore: "Hesap yok, kurulum gerekmez · Masaüstü uygulaması yolda",
        },

        why: {
            label: "Neden Ozden Learn",
            items: [
                { icon: "eye", title: "Hemen görürsün", text: "Yazdığın bir an sonra sayfandadır. İlk satırdan önce ayarlanacak bir şey yok." },
                { icon: "done", title: "Sayfana bakar", text: "Sayfa istenen işi yapınca adım tamamdır. Verdiğin adlar ve izlediğin yol sana kalmış." },
                { icon: "lock", title: "Sende kalır", text: "Hesap yok, telemetri yok. Yazdıkların, tarayıcı sürümünde de kendi bilgisayarında durur." },
                { icon: "globe", title: "Kurulum gerekmez", text: "Tarayıcında tek tıkla başla. Masaüstü uygulaması Mac'te yaklaşık 6 MB'tır ve internetsiz çalışır." },
            ],
        },

        demo: {
            label: "Canlı demo",
            note: "Uygulamanın gerçek penceresi. Bu demoya yazdıkların sayfadan çıkınca silinir; tarayıcı sürümünde ise kalır.",
            click: "Denemek için tıkla",
            open: "Tarayıcı sürümünde devam et",
            narrow: "Dar bir ekranda bu yalnızca bir resim: pencere daha geniş bir ekran ister.",
            scenes: "Demonun gösterdiği",
            sceneNames: { lesson: "Bir ders", game: "Yılan oyunu", projects: "Projeler", own: "Kendi sayfan" },
            tries: {
                lesson: "Dene: koddaki 300 sayısını sağa sürükle, zarların arasında 50 px kalana kadar.",
                game: "Dene: yılanın sayfasına tıkla, sonra ok tuşlarıyla oyna.",
                projects: "Dene: listeden bir proje seç. Bitmiş sayfası hemen çalışır.",
                own: "Dene: soldan bir parça seç, satırları koduna gelsin.",
            },
            themes: "Sayfanın ve demonun renkleri",
            themeNames: { light: "Açık", dark: "Koyu" },
        },

        idea: {
            title: "Koddaki sayı, sayfada bir ölçüdür",
            intro: "left: 240 ne demek? Görürsün: her sayı, sayfanın üstüne aynı renkle çizilir. Sayıyı sürüklersen nesne de onunla gider.",
            comment: "// Zar",
            figure: "Koddaki dört sayı ve bir zarın sayfasında aynı dört ölçü",
        },

        projects: {
            title: "On altı proje, her biri bir öncekinden biraz ileride",
            intro: "Hepsi 89 küçük adım. İstediğin projeden başlayabilirsin: birine tıkla, dersi tarayıcında açılsın.",
            open: "{title}: dersi aç",
            names: {
                hello: { title: "Merhaba dünya", text: "Düğme ve metin kutusu" },
                table: { title: "Çarpım tablosu", text: "Aynı işi on kez yapmak" },
                calculator: { title: "Hesap makinesi", text: "Fonksiyon, sayı ve metin" },
                dice: { title: "Zar", text: "Resim ve rastgele sayı" },
                "tic-tac-toe": { title: "XOX", text: "Sıra kimde?" },
                counter: { title: "Sayaç", text: "Her saniye çalışan kod" },
                clock: { title: "Duvar saati", text: "Saat ve açılar" },
                stopwatch: { title: "Kronometre", text: "Başlatmak ve durdurmak" },
                "math-game": { title: "Matematik oyunu", text: "Sormak ve cevaba bakmak" },
                colors: { title: "Renk sözlüğü", text: "Listede aramak" },
                letters: { title: "Harf sayacı", text: "Yazının uzunluğu" },
                average: { title: "Not ortalaması", text: "Büyüyen bir liste" },
                password: { title: "Şifre üretici", text: "Cevap veren fonksiyon" },
                rocket: { title: "Roketi sür", text: "Klavyenin tuşları" },
                search: { title: "Aranabilir liste", text: "Göstermek ve gizlemek" },
                snake: { title: "Yılan oyunu", text: "Hepsi bir arada" },
            },
        },

        help: {
            title: "Takıldığında",
            intro: "Öğrenirken herkes yanlış yapar. Uygulama, cevabı hemen söylemeden yardım eder.",
            items: [
                { icon: "alert", title: "Yanlışlar düz sözlerle", text: "Bir yanlış, olduğu satırın altında anlatılır; tarayıcının diliyle değil, bildiğin sözlerle." },
                { icon: "ruler", title: "Şu an ne görüyor", text: "\"Yanlış\" demez, \"şu an 25 px\" der: denetim, sayfanda ölçtüğünü söyler." },
                { icon: "bulb", title: "Çözümden önce ipucu", text: "Her adımın ipuçları var. Çözüm en sonda, yalnızca sen istersen gelir." },
                { icon: "repeat", title: "Hiç bitmeyen döngü", text: "Senin yerine durdurulur, içindeki değerleri de görürsün." },
                { icon: "book", title: "Sözcükler için el kitabı", text: "38 kısa sayfa. Kodundaki bir sözcükte F1'e bas: ne yaptığı, çalışan bir örnekle." },
                { icon: "letters", title: "Okuması kolay", text: "Açık ya da koyu, üç yazı boyu, Türkçe ya da İngilizce: adımlar, iletiler ve koddaki açıklamalar." },
            ],
        },

        own: {
            title: "Sonra kendi projeni yap",
            intro: "Boş bir sayfayla ya da bitirdiğin bir projenin kopyasıyla başla.",
            items: [
                { icon: "pieces", title: "Hazır parçalar", text: "Düğme, resim, koşul, tekrar: birini seç, birkaç satırı koduna gelsin; orada değiştir." },
                { icon: "list", title: "Sayfada ne var", text: "Her nesne, dört sayısıyla bir listede. Üstüne gelince ölçülerini görürsün, tıklayınca satırına gidersin." },
                { icon: "image", title: "Kendi resimlerin", text: "Bilgisayarından bir fotoğraf ya da çizim ekle, adıyla kullan." },
                { icon: "file", title: "Tek dosya, paylaşması kolay", text: "Sayfanı, resimleri içinde tek dosya olarak kaydet. Her bilgisayarda, her tarayıcıda açılır." },
                { icon: "code", title: "Gerçek JavaScript", text: "Değişken, fonksiyon, koşul, döngü ve liste: burada öğrendiğin, başka araçlarda da işine yarar." },
                { icon: "copy", title: "Kaybolmaz", text: "Kodun sen yazarken kendiliğinden kaydedilir, her değişiklik geri alınabilir." },
            ],
        },

        privacy: {
            title: "Kayıt olmak yok",
            intro: "Uygulama kim olduğunu hiç sormaz; bir çocuk da adını ya da e-postasını vermeden kullanabilir.",
            items: [
                { title: "Bilgisayarında durur", text: "Uygulamada kodun ve resimlerin tek bir klasördedir. Tarayıcıda ise tarayıcının bu siteye ayırdığı yerdedir. Oradan silersen geriye bir şey kalmaz." },
                { title: "Hiçbir şey gönderilmez", text: "Telemetri, reklam, haber yok. Masaüstü uygulaması hiçbir yere bağlanmaz. Tarayıcıda yalnızca sayfanın kendisi GitHub'dan yüklenir; GitHub bu ziyareti her site gibi görür." },
                { title: "Kapalı bir çerçeve", text: "Yaptığın sayfa kendi çerçevesinde çalışır. Kodu ne dosyalarına ulaşır ne de ağa." },
                { title: "Açık kaynak", text: "Uygulamanın ne yaptığını herkes okuyabilir (Apache Lisansı 2.0)." },
            ],
            itemsBefore: { openSource: "Uygulamanın ne yaptığını ilk sürümle birlikte herkes okuyabilecek (Apache Lisansı 2.0)." },
        },

        download: {
            title: "İndir",
            titleBefore: "Bugün tarayıcında",
            intro: "macOS, Windows ve Linux için ücretsiz. Sürüm {version}.",
            introBefore: "Masaüstü uygulaması hazırlanıyor, şimdilik indirilecek bir dosya yok. macOS, Windows ve Linux için ücretsiz ve açık kaynak olacak.",
            keep: "Tarayıcıda kodun bu bilgisayarda, bu tarayıcıda durur. Tarayıcının verilerini temizlersen silinir; Safari bunu, bir hafta uğramazsan kendisi de yapabilir. Bu yüzden arada bir çalışmalarını dosyaya kaydet (Ayarlar → Bütün çalışmalarımı dosyaya kaydet). Aynı dosya masaüstü uygulamasında da açılır.",
            systems: { mac: "macOS", windows: "Windows", linux: "Linux" },
            states: [
                { title: "Tarayıcıda", text: "Hazır. Her adım bir bilgisayarda Chrome, Firefox ve Safari'de denendi." },
                { title: "macOS", text: "Bütün dersler Apple Silicon'lu bir Mac'te, pencerede denendi. macOS 12.3 ya da yenisi." },
                { title: "Windows 11", text: "Her değişiklik, kurulum dosyasıyla birlikte gerçek bir pencerede deneniyor." },
                { title: "Linux", text: "Onun da dosyaları olacak, ama uygulamayı orada henüz kimse denemedi." },
            ],
            files: {
                macArm: "Apple Silicon",
                macIntel: "Intel",
                windowsSetup: "Kurulum",
                windowsMsi: "Windows Installer paketi",
                linuxDeb: "Debian paketi",
                linuxRpm: "RPM paketi",
                linuxAppImage: "AppImage",
            },
            notes: {
                mac: "macOS 12.3 ya da yenisi için. Uygulama henüz bir sertifikayla imzalı değil, bu yüzden macOS bir kez sorar: uygulamanın açılamadığını söylerse Sistem Ayarları → Gizlilik ve Güvenlik'i aç ve Yine de Aç'a bas.",
                windows: "Kurulum dosyaları henüz bir sertifikayla imzalı değil: SmartScreen \"Windows bilgisayarınızı korudu\" derse Ek bilgi'ye, sonra Yine de çalıştır'a bas.",
                linux: "Debian paketi Ubuntu 22.04 ve 24.04'e kuruldu ve açıldı; dersleri Linux'ta henüz kimse baştan sona denemedi. AppImage kendi WebKitGTK'sını taşır, bu yüzden daha büyüktür; çalışma izni ver: chmod +x Ozden*.AppImage",
            },
            allVersions: "Bütün sürümler ve notları GitHub'da",
            sourceTitle: "Ya da kaynaktan derle",
            sourceText: "Rust 1.90 ya da daha yenisi, bir C derleyicisi ve Tauri CLI ile:",
            sourceComment: "# bu sistemin kurulum dosyası, target/release/bundle/ içinde",
            copy: "Komutları kopyala",
            copied: "Kopyalandı",
        },

        made: {
            title: "Neyle yapıldı",
            intro: "Derslerde yaptığın sayfalar, uygulamanın penceresi ve bu site aynı küçük kütüphaneyle yazıldı.",
            items: [
                { name: "basic.js", text: "Öğrenirken kullandığın kütüphane: sayfadaki bir düğme, bir satır JavaScript'tir." },
                { name: "OzdenUI", text: "Pencerenin komponentleri: kod editörü, listeler, menüler, düğmeler." },
                { name: "OzdenUI for Tauri", text: "Bunun gibi bir masaüstü uygulamasının şablonu. Kendi uygulamanı ondan başlat." },
                { name: "OzdenUI skill", text: "Yapay zekâ kodlama aracına (Claude Code, Codex, Cursor...) OzdenUI ile arayüz yapmayı öğretir." },
                { name: "Tauri ve Rust", text: "Pencerenin çevresindeki masaüstü uygulaması." },
            ],
        },

        footer: {
            author: "Yapan: Buğra Özden",
            claude: "Claude Code (Anthropic) yardımıyla geliştirildi",
            license: "Apache Lisansı 2.0",
            source: "Kaynak kod",
            family: "Aynı aileden:",
            database: "Ozden DB, veritabanı editörü",
            transfer: "Ozden FTP, dosya aktarım istemcisi",
        },
    },

};
