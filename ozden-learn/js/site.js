/* Bismillah */

/*

site.js - the website of Ozden Learn v0.1

THE PAGE OF THE APP (__projects/ozden-learn) in the minimal look of OzdenUI: basic.js and the OzdenUI components in the
two themes of the app (SITE_THEMES). It opens in the light one; the round buttons over the demo give the page and the
window of the app in the demo the other one.
The sections: sections.js. The texts, English and Turkish: texts.js.
- The language: the one of the address (?lang=tr), else the first one of the browser that the site has, else English.
- The header stays at the top; the rest scrolls in a ScrollArea (Site.pageArea).
- The app itself is in app/: the version in the browser (Site.openApp), and the demo (Site.createDemo in sections.js).
- Before the first release (SITE_CONFIG.isReleased: 0) the page says that the desktop app is on its way, has no file to
  download and no link to the repository, which is private until then. The version in the browser needs no release.
- The texts and the lines take SITE_COLORS: names of CSS variables, which Site.paintGround fills with the shades of the
  theme. What takes another color of the theme (a button, a picture) is painted in Site.onTheme.
- A narrow window (under SITE_SIZE.narrowWidth): one column, smaller titles, the sections in a menu, the demo only a
  picture.

Started Date: December 2026
Webpage: https://bug7a.github.io/ozden-learn/

Copyright 2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

// *** THE SETTINGS

const SITE_CONFIG = {
    version: "0.1.1",
    // 0: no file to download and no public repository yet. 1: the downloads below, the links to the repository, the
    // build from the source.
    isReleased: 1,
    // Here pages that read the app, on the web the app itself (tools/make-site.sh)
    appPage: "app/", // the app in the browser: ?lang=tr&project=dice (readAddress in the app.js of the app)
    demoPage: "app/demo.html", // the same with the scenes of the demo (app/scenes.js)
    siteURL: "https://bug7a.github.io/ozden-learn/", // the address of the page (canonical, hreflang, sitemap.xml)
    repositoryURL: "https://github.com/bug7a/ozden-learn",
    releasesURL: "https://github.com/bug7a/ozden-learn/releases",
    licenseURL: "https://github.com/bug7a/ozden-learn/blob/main/LICENSE",
    authorURL: "https://bug7a.github.io/",
    claudeCodeURL: "https://claude.com/product/claude-code",
    databaseURL: "https://bug7a.github.io/ozden-db/", // Ozden DB and Ozden FTP, the other apps of the family
    transferURL: "https://bug7a.github.io/ozden-ftp/",
    // The files of a release (the names tauri-action gives them, as in Ozden DB). At the first release: the names and
    // the sizes from `gh release view vX.Y.Z --json assets`, Ex: size: "6.0 MB" (an empty one is not shown).
    downloads: {
        mac: [
            { key: "macArm", type: ".dmg", file: "Ozden.Learn_{version}_aarch64.dmg", size: "2.7 MB" },
            { key: "macIntel", type: ".dmg", file: "Ozden.Learn_{version}_x64.dmg", size: "2.8 MB" },
        ],
        windows: [
            { key: "windowsSetup", type: ".exe", file: "Ozden.Learn_{version}_x64-setup.exe", size: "2.4 MB" },
            { key: "windowsMsi", type: ".msi", file: "Ozden.Learn_{version}_x64_en-US.msi", size: "3.2 MB" },
        ],
        linux: [
            { key: "linuxDeb", type: ".deb", file: "Ozden.Learn_{version}_amd64.deb", size: "3.3 MB" },
            { key: "linuxRpm", type: ".rpm", file: "Ozden.Learn-{version}-1.x86_64.rpm", size: "3.3 MB" },
            { key: "linuxAppImage", type: "", file: "Ozden.Learn_{version}_amd64.AppImage", size: "82 MB" },
        ],
    },
    systems: ["mac", "windows", "linux"],
    // The sections the header goes to (keys of Site.sections and of TX.nav)
    navSections: ["projects", "own", "download"],
    // The addresses of SITE_TEXTS.made.items, in the same order
    madeWithURLs: [
        "https://bug7a.github.io/basic.js/",
        "https://bug7a.github.io/js-components/",
        "https://bug7a.github.io/ozdenui-tauri-template/",
        "https://github.com/bug7a/ozdenui-skills",
        "https://tauri.app/",
    ],
};

// *** THE LANGUAGE OF THE PAGE (an item of SITE_LANGUAGES)

const findSiteLanguage = function () {
    const find = (code) => SITE_LANGUAGES.find(function (language) { return language.code == code; });
    const asked = find(new URLSearchParams(location.search).get("lang"));
    if (asked) return asked;
    // A browser says a country too: de-AT, pt-PT
    const ownCodes = (navigator.languages || []).map(function (name) { return name.toLowerCase().split("-")[0]; });
    return find(ownCodes.find(find)) || SITE_LANGUAGES[0];
};

const SITE_LANGUAGE = findSiteLanguage();
const TX = SITE_TEXTS[SITE_LANGUAGE.code];

// *** THE LOOK: the two themes of the app

// The texts, the lines and the marks on a dark and on a light ground
// measure...: the colors of the numbers in the app (LOOKS in its ui/look.js), onMeasure: a number written on one of them
const DARK_SHADES = {
    text: White(0.88),
    softText: White(0.62),
    faintText: White(0.56),
    line: White(0.18),
    hover: White(0.06),
    ok: "#7FE3B5",
    quietLine: White(0.08), // between the sections: quieter than the lines of the controls
    side: "#232423",
    icon: White(0.62),
    measureLeft: "#8CC4EE",
    measureTop: "#C9A8F5",
    measureSize: "#F29AC4",
    onMeasure: "#1A1A19",
    scrollBar: ScrollArea.MINIMAL_DARK_COLORS.scrollBar,
    scrollBarGrip: ScrollArea.MINIMAL_DARK_COLORS.scrollBarGrip,
};
const LIGHT_SHADES = {
    text: Black(0.85),
    softText: Black(0.6),
    faintText: Black(0.56),
    line: Black(0.2),
    hover: Black(0.05),
    ok: "#187958",
    quietLine: Black(0.1),
    side: "#F6F7F8",
    icon: Black(0.6),
    measureLeft: "#2467B8",
    measureTop: "#7A45B0",
    measureSize: "#B0386F",
    onMeasure: "#FFFFFF",
    scrollBar: ScrollArea.MINIMAL_COLORS.scrollBar,
    scrollBarGrip: ScrollArea.MINIMAL_COLORS.scrollBarGrip,
};

// appTheme: its name in the settings of the app (the demo)
// mainTone: the main action, the only filled button. The names: TX.demo.themeNames
const SITE_THEMES = {
    light: { appTheme: "minimal", styleName: "minimal", mainTone: "ink", ground: "#FFFFFF", accent: Tabs.MINIMAL_COLORS.ink, shades: LIGHT_SHADES, isLight: 1 },
    dark: { appTheme: "minimalDark", styleName: "minimalDark", mainTone: "inkDark", ground: "#1A1A19", accent: Tabs.MINIMAL_DARK_COLORS.ink, shades: DARK_SHADES },
};
const FIRST_THEME = "light";
const SITE_LOGO = "images/logo.svg";

// SITE_COLORS.text is "var(--site-text)": the shade of the theme the page is in
// WHY variables: every text and line changes with the theme by itself, also one that is made later
const SITE_COLORS = {};
Object.keys(LIGHT_SHADES).forEach(function (name) { SITE_COLORS[name] = "var(--site-" + name + ")"; });

const SITE_SIZE = {
    contentWidth: 1040,
    side: 24,
    narrowSide: 16,
    narrowWidth: 720, // a narrower window: one column, smaller titles, the sections in a menu, the demo a picture
    header: 52,
    sectionSpace: 88,
    narrowSectionSpace: 56,
    sectionGap: 36, // between the heading of a section and its parts
    textWidth: 640, // the longest line of a paragraph
    logo: 24,
};

const SITE_TYPE = {
    hero: 48,
    narrowHero: 32,
    title: 28,
    narrowTitle: 22,
    lead: 18,
    narrowLead: 16,
    body: 15,
    small: 13,
    eyebrow: 12,
    lineHeight: "1.6", // WHY a text: a number of basic.js is in px
};

const LARGE_BUTTON = { height: 36, padding: 14, gap: 8, fontSize: 14, iconSize: 16 };

// *** THE ICONS (24 x 24 lines): a button takes them dark, a dark package turns them white

const SITE_ICON_PATHS = {
    eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    done: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/>',
    bulb: '<path d="M9 17.5h6M10 20.5h4"/><path d="M8.5 14.5a6 6 0 1 1 7 0c-.6.5-.9 1.2-.9 3H9.4c0-1.8-.3-2.5-.9-3z"/>',
    repeat: '<path d="M20 12a8 8 0 1 1-2.5-5.8"/><path d="M20.5 3v5h-5"/>',
    book: '<path d="M12 6.5C10 5 7 4.5 3 4.5v14c4 0 7 .5 9 2 2-1.5 5-2 9-2v-14c-4 0-7 .5-9 2z"/><path d="M12 6.5v14"/>',
    ruler: '<path d="M4 8v8M20 8v8M4 12h16"/><path d="m7 9.5-2.5 2.5L7 14.5M17 9.5l2.5 2.5-2.5 2.5"/>',
    letters: '<path d="M3 18 7.5 6 12 18M4.5 14h6"/><path d="M20.5 11v7"/><circle cx="17.5" cy="14.5" r="3"/>',
    pieces: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="14" width="7" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/><path d="M17 4v7M13.5 7.5h7"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m3.5 17.5 5-5 4 4 3-3 5 5"/>',
    file: '<path d="M14 3.5H7A1.5 1.5 0 0 0 5.5 5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3.5V8h4.5"/>',
    code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    pointer: '<path d="m5 3 14 7-6 2-2 6z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/>',
};
const SITE_BUTTON_ICON_COLOR = "#1F1F1F";

const siteIcon = function (name, color = SITE_BUTTON_ICON_COLOR, strokeWidth = 2) {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="' + color + '" stroke-width="' + strokeWidth + '" stroke-linecap="round" stroke-linejoin="round">' + SITE_ICON_PATHS[name] + "<\/svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
};

// *** THE STATE OF THE PAGE

const Site = {
    system: "", // "mac", "windows", "linux" or "" (a phone, or not known)
    isNarrow: false,
    sections: {}, // key -> the group of a section (the header scrolls to it)
    layoutFunctions: [], // func(isNarrow), run at the start and when the window changes its size
    themeKey: "", // the key of SITE_THEMES the page is in
    themeFunctions: [], // func(theme), run at the start and when another theme is chosen
    pageArea: null, // the ScrollArea of the page
    header: null,
    demo: null, // the live demo (Site.createDemo)
};

// *** THE HELPERS

// A text of SITE_TEXTS with its {names} filled
Site.fill = function (text, values) {
    return Object.keys(values).reduce(function (result, name) {
        return result.split("{" + name + "}").join(values[name]);
    }, text);
};

// The system of the computer, for the first download button ("" on a phone or a tablet: they get no app)
Site.detectSystem = function () {
    const platform = navigator.platform || "";
    if (/iPhone|iPad|iPod|Android|arm|aarch/i.test(platform)) return "";
    // WHY the touch points: an iPad says "MacIntel"
    if (/^Mac/i.test(platform)) return (navigator.maxTouchPoints > 1) ? "" : "mac";
    if (/^Win/i.test(platform)) return "windows";
    if (/Linux/i.test(platform)) return "linux";
    return "";
};

// func(isNarrow): the size of a part that changes with the window; it runs now, and again on every resize
Site.onLayout = function (func) {
    Site.layoutFunctions.push(func);
    func(Site.isNarrow);
};

Site.layout = function () {
    Site.isNarrow = (page.width < SITE_SIZE.narrowWidth);
    Site.layoutFunctions.forEach(function (func) { func(Site.isNarrow); });
};

// func(theme): the colors of a part that change with the theme; it runs now, and again for every chosen theme
Site.onTheme = function (func) {
    Site.themeFunctions.push(func);
    func(Site.getTheme());
};

Site.getTheme = function () {
    return SITE_THEMES[Site.themeKey];
};

// The page and the demo in another theme. The address keeps it, so another language and a reload have it too.
Site.setTheme = function (key) {
    Site.themeKey = key;
    Site.themeFunctions.forEach(function (func) { func(Site.getTheme()); });
    const url = new URL(location.href);
    if (key == FIRST_THEME) url.searchParams.delete("theme");
    else url.searchParams.set("theme", key);
    history.replaceState(null, "", url.href);
};

// The theme of the address (?theme=dark), else the first one
Site.findThemeKey = function () {
    const key = new URLSearchParams(location.search).get("theme");
    return Object.keys(SITE_THEMES).includes(key) ? key : FIRST_THEME;
};

Site.openURL = function (url) {
    window.open(url, "_blank", "noopener");
};

// The app in the browser, in the language of the page. project: a key of PROJECTS; without one it opens where it was left
// WHY the same tab: two tabs of the app share one work, and the mark in its corner leads back here
Site.openApp = function (project = "") {
    location.href = SITE_CONFIG.appPage + "?lang=" + SITE_LANGUAGE.code + (project ? "&project=" + project : "");
};

// The object opens url in a new tab: a click, or Enter with the keyboard. open: what it does in place of that
Site.makeLink = function (obj, url, label, open = function () { Site.openURL(url); }) {
    obj.clickable = 1;
    obj.cursor = "pointer";
    obj.role = "link";
    obj.tabIndex = 0;
    obj.aria = { label: label };
    obj.on("click", function () { open(); });
    obj.on("keydown", function (self, event) {
        if (event.key == "Enter") open();
    });
    return obj;
};

// A text that is a link: soft, and lighter under the mouse
Site.createTextLink = function (text, url, fontSize = SITE_TYPE.small) {
    const link = Label({ text: text, fontSize: fontSize, textColor: SITE_COLORS.softText });
    Site.makeLink(link, url, text);
    link.onHoverChange(function (self, isOver) {
        link.textColor = isOver ? SITE_COLORS.text : SITE_COLORS.softText;
        link.css = { textDecoration: isOver ? "underline" : "none" };
    });
    return link;
};

// A button in the theme of the page. isMain: the main action, filled with the accent
Site.createButton = function (params, isMain = false) {
    const button = SmartButton(Object.assign({ styleName: Site.getTheme().styleName }, params));
    Site.onTheme(function (theme) {
        button.styleName = theme.styleName;
        button.setStyle({ focus: SmartButton.styles[theme.styleName].style.focus });
        if (isMain) button.setTone(theme.mainTone);
    });
    return button;
};

// The name of a button in a bubble, in the theme of the page
Site.addHint = function (button, text, position) {
    button.tooltip = Tooltip({ target: button, hintText: text, hintPosition: position });
    Site.onTheme(function (theme) { button.tooltip.styleName = theme.styleName; });
};

// GROUP: Tabs in the theme of the page (group.tabs)
// WHY made again for another theme: Tabs takes its look when it is made
Site.createTabs = function (params) {
    const group = HGroup({ width: params.width, height: "auto", align: "left center", clipContent: 0, css: { maxWidth: "100%" } });
    endGroup();
    Site.onTheme(function (theme) {
        const value = group.tabs ? group.tabs.value : params.value;
        if (group.tabs) group.tabs.remove();
        const themeParams = Object.assign({}, params, { styleName: theme.styleName, value: value });
        group.tabs = createIn(group, function () { return Tabs(themeParams); });
    });
    return group;
};

// A line icon beside a text. shadeName: its color, a name of the shades of the theme
Site.createLineIcon = function (name, size, strokeWidth = 1.8, shadeName = "icon") {
    const icon = Icon({ width: size, height: size, alt: "", shrink: 0 });
    let color = "";
    // WHY painted: a picture does not see the variables of the page
    Site.onTheme(function (theme) {
        if (theme.shades[shadeName] == color) return;
        color = theme.shades[shadeName];
        icon.load(siteIcon(name, color, strokeWidth));
    });
    return icon;
};

// A button of the minimal template, a little larger for a page that is read (Ex: the downloads)
Site.createLargeButton = function (params, isMain = false) {
    // WHY a new style object each time: a component fills the missing keys of its params into them
    const style = {
        layout: { padding: [LARGE_BUTTON.padding, 0], gap: LARGE_BUTTON.gap },
        label: { fontSize: LARGE_BUTTON.fontSize },
        icon: { width: LARGE_BUTTON.iconSize, height: LARGE_BUTTON.iconSize },
    };
    return Site.createButton(Object.assign({ height: LARGE_BUTTON.height, style: style }, params), isMain);
};

// A button with no line around it (the line comes under the mouse)
Site.createQuietButton = function (text, iconName, onClick) {
    return Site.createButton({
        labelText: text,
        iconFile: iconName ? siteIcon(iconName) : "",
        style: { box: { borderColor: "transparent" } },
        onClick: onClick,
    });
};

// The page goes to a place, smoothly (at once when the system asks for less motion)
Site.scrollPageTo = function (top) {
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // WHY scrollTo of the element: setScrollTop of ScrollArea has no motion
    Site.pageArea.scrollBox.elem.scrollTo({ top: top, behavior: isReduced ? "auto" : "smooth" });
};

Site.scrollToSection = function (key) {
    const section = Site.sections[key];
    if (!section) return;
    const box = Site.pageArea.scrollBox.elem;
    Site.scrollPageTo(section.elem.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop);
    history.replaceState(null, "", location.search + "#" + key);
};

// The same page in another language
// WHY English has its name in the address too: without one a browser gets the page in its own language
Site.setLanguage = function (code) {
    if (code == SITE_LANGUAGE.code) return;
    const url = new URL(location.href);
    url.searchParams.set("lang", code);
    location.href = url.href;
};

// *** THE PARTS OF A SECTION

// GROUP: a section in the middle of the page, at most contentWidth wide; a quiet line over it (not the first one).
// spaces: the room over and under it, [wide, narrow]
Site.startSection = function (key, hasLine = 1, spaces = [SITE_SIZE.sectionSpace, SITE_SIZE.narrowSectionSpace]) {
    const section = VGroup({ width: "100%", height: "auto", align: "center top", clipContent: 0 });
    const inner = VGroup({ width: "100%", height: "auto", align: "left top", gap: SITE_SIZE.sectionGap, clipContent: 0 });
    inner.css = { maxWidth: SITE_SIZE.contentWidth + "px" };
    if (hasLine) {
        inner.border = [0, 1, 0, 0];
        inner.borderColor = SITE_COLORS.quietLine;
    }
    Site.onLayout(function (isNarrow) {
        section.padding = [isNarrow ? SITE_SIZE.narrowSide : SITE_SIZE.side, 0];
        inner.padding = [0, isNarrow ? spaces[1] : spaces[0]];
    });
    Site.sections[key] = section;
    return inner;
};

Site.endSection = function () {
    endGroup();
    endGroup();
};

Site.createTitle = function (text) {
    const title = Label({ width: "100%", text: text, bold: 1, textColor: SITE_COLORS.text, css: { textWrap: "balance" } });
    title.role = "heading";
    title.aria = { level: 2 };
    Site.onLayout(function (isNarrow) { title.fontSize = isNarrow ? SITE_TYPE.narrowTitle : SITE_TYPE.title; });
    return title;
};

Site.createParagraph = function (text, fontSize = SITE_TYPE.body, textColor = SITE_COLORS.softText) {
    return Label({
        width: "100%",
        text: text,
        fontSize: fontSize,
        textColor: textColor,
        lineHeight: SITE_TYPE.lineHeight,
        css: { maxWidth: SITE_SIZE.textWidth + "px", textWrap: "pretty" },
    });
};

// A title, the sentence under it and, when given, a line of the body text under that
Site.createHeading = function (titleText, introText, noteText = "") {
    VGroup({ width: "100%", height: "auto", align: "left top", gap: 10, clipContent: 0 });
        Site.createTitle(titleText);
        Site.createParagraph(introText, SITE_TYPE.lead);
        if (noteText) Site.createParagraph(noteText);
    endGroup();
};

// A small capital line over a part (Ex: "LIVE DEMO")
Site.createEyebrow = function (text) {
    return Label({ text: text, fontSize: SITE_TYPE.eyebrow, bold: 1, textColor: SITE_COLORS.softText, css: { textTransform: "uppercase", letterSpacing: "0.6px" } });
};

// GROUP: a grid of items of at least minWidth: as many columns as fit (one on a phone); gap [x, y]
Site.startGrid = function (minWidth, gap) {
    return HGroup({
        width: "100%",
        height: "auto",
        align: "left top", // WHY: the items of a line start at the same height (a group centers them)
        clipContent: 0,
        // WHY a CSS grid: the columns follow the width of the window by themselves, and the items of a line are as
        //     high as the highest one
        css: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(" + minWidth + "px, 100%), 1fr))", gap: gap[1] + "px " + gap[0] + "px" },
    });
};

// The scroll bar of the page in the shades of the theme
Site.getBarColors = function () {
    return { bar_color: SITE_COLORS.scrollBar, bar_mouseOverColor: SITE_COLORS.scrollBar, bar_gripColor: SITE_COLORS.scrollBarGrip };
};

// The name of a section in the header (the downloads have another one until the first release)
Site.getSectionName = function (key) {
    if (key == "download" && !SITE_CONFIG.isReleased) return TX.nav.downloadBefore;
    return TX.nav[key];
};

// *** THE HEADER: the name at the left; the sections (a menu on a narrow window), GitHub and the languages

Site.createHeader = function () {
    const header = HGroup({ width: "100%", height: SITE_SIZE.header, align: "center center", shrink: 0, clipContent: 0 });
    header.border = [0, 0, 0, 1];
    header.borderColor = SITE_COLORS.quietLine;

        const bar = HGroup({ width: "100%", height: "100%", align: "left center", gap: 4, clipContent: 0 });
        bar.css = { maxWidth: SITE_SIZE.contentWidth + "px" };

            Site.createBrand();
            Box({ width: 1, height: 1, grow: 1, color: "transparent" });

            const navButtons = SITE_CONFIG.navSections.map(function (key) {
                return Site.createQuietButton(Site.getSectionName(key), "", function () { Site.scrollToSection(key); });
            });

            if (SITE_CONFIG.isReleased) Site.createSourceButton();

            Site.createLanguageMenu();
            const btnMenu = Site.createSectionMenu();

        endGroup();

    endGroup();

    Site.onTheme(function (theme) { header.color = theme.ground; });
    Site.onLayout(function (isNarrow) {
        header.padding = [isNarrow ? SITE_SIZE.narrowSide : SITE_SIZE.side, 0];
        navButtons.forEach(function (button) { button.visible = isNarrow ? 0 : 1; });
        btnMenu.visible = isNarrow ? 1 : 0;
    });
    return header;
};

Site.createSourceButton = function () {
    const btnSource = Site.createQuietButton(TX.nav.source, "external", function () { Site.openURL(SITE_CONFIG.repositoryURL); });
    Site.addHint(btnSource, TX.nav.sourceHint, "bottom");
    return btnSource;
};

// The sections in a menu, for a narrow window (the buttons of the header do not fit there)
Site.createSectionMenu = function () {
    const items = SITE_CONFIG.navSections.map(function (key) { return { key: key, text: Site.getSectionName(key) }; });
    const btnMenu = Site.createButton({ labelText: "", iconFile: siteIcon("menu"), ariaLabel: TX.nav.menu });
    Site.addMenu(btnMenu, items, Site.scrollToSection);
    return btnMenu;
};

// The language of the page; its menu has every language in its own name
Site.createLanguageMenu = function () {
    const items = SITE_LANGUAGES.map(function (language) {
        return { key: language.code, text: language.name, checked: (language == SITE_LANGUAGE) ? 1 : 0 };
    });
    const btnLanguage = Site.createButton({
        labelText: SITE_LANGUAGE.shortName,
        iconFile: siteIcon("globe"),
        ariaLabel: TX.nav.language + ": " + SITE_LANGUAGE.name,
    });
    Site.addHint(btnLanguage, TX.nav.language, "bottom");
    Site.addMenu(btnLanguage, items, Site.setLanguage);
    return btnLanguage;
};

// A menu under a button, in the theme of the page. onChoose(key)
Site.addMenu = function (button, items, onChoose) {
    let menu = null;
    button.aria = { haspopup: "menu" };
    // WHY made again for another theme: ContextMenu takes its look when it is made
    Site.onTheme(function (theme) {
        if (menu) menu.remove();
        menu = ContextMenu({
            styleName: theme.styleName,
            target: button,
            trigger: "click",
            minWidth: 160,
            items: items,
            ariaLabel: button.ariaLabel,
            onOpen: function () { if (button.tooltip) button.tooltip.hideHint(); },
            onClick: function (self, item) { onChoose(item.key); },
        });
        const ownMenu = menu;
        // WHY: a menu button opens its menu under it, also from the keyboard (a click by Enter has no mouse point);
        // the target keeps its other work: a second click on the button closes the menu.
        ownMenu.openWithEvent = function (event, source) { ownMenu.openBelow(source); };
    });
};

// The logo and the name: they go to the top of the page
Site.createBrand = function () {
    const brand = HGroup({ width: "auto", height: "auto", align: "left center", gap: 10, padding: [0, 4], clipContent: 0 });
    brand.clickable = 1;
    brand.cursor = "pointer";
    brand.role = "link";
    brand.tabIndex = 0;
    brand.aria = { label: "Ozden Learn" };

        const logo = Icon({ width: SITE_SIZE.logo, height: SITE_SIZE.logo, alt: "" });
        logo.load(SITE_LOGO);
        Label({ text: "Ozden Learn", fontSize: SITE_TYPE.body, bold: 1, textColor: SITE_COLORS.text });

    endGroup();

    const goTop = function () {
        Site.scrollPageTo(0);
        history.replaceState(null, "", location.pathname + location.search);
    };
    brand.on("click", goTop);
    brand.on("keydown", function (self, event) {
        if (event.key == "Enter") goTop();
    });
    return brand;
};

// *** THE START

// The canonical address and the description of the language of the page (English: the address, the others: ?lang=tr)
// WHY here and not in index.html: the languages are one file; a canonical of the English page in the file would send
// the others there
Site.setSearchTags = function () {
    const isFirst = (SITE_LANGUAGE == SITE_LANGUAGES[0]);
    const address = SITE_CONFIG.siteURL + (isFirst ? "" : "?lang=" + SITE_LANGUAGE.code);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
    }
    canonical.href = address;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = TX.metaDescription;
};

// What is behind the page, the shades of SITE_COLORS, and the bar of the browser on a phone
Site.paintGround = function (theme) {
    const root = document.documentElement;
    page.color = theme.ground;
    root.style.backgroundColor = theme.ground;
    document.body.style.backgroundColor = theme.ground;
    Object.keys(SITE_COLORS).forEach(function (name) { root.style.setProperty("--site-" + name, theme.shades[name]); });
    document.querySelector('meta[name="theme-color"]').content = theme.ground;
    document.querySelector('meta[name="color-scheme"]').content = theme.isLight ? "light" : "dark";
};

const start = function () {
    Site.themeKey = Site.findThemeKey();
    Site.onTheme(Site.paintGround);
    document.documentElement.lang = SITE_LANGUAGE.htmlLang;
    document.title = TX.pageTitle;
    Site.setSearchTags();
    Site.system = Site.detectSystem();
    Site.isNarrow = (page.width < SITE_SIZE.narrowWidth);

    VGroup({ left: 0, top: 0, width: "100%", height: "100%", align: "left top" });

        Site.header = Site.createHeader();

        // The rest of the window scrolls
        Site.pageArea = ScrollArea({ styleName: Site.getTheme().styleName, align: "center top", style: { scrollBar: Site.getBarColors() } });
            Site.createHero();
            Site.createIdea();
            Site.createProjects();
            Site.createHelp();
            Site.createOwn();
            Site.createPrivacy();
            Site.createDownloads();
            Site.createMadeWith();
            Site.createFooter();
        endGroup();

    endGroup();

    page.onResize(Site.layout);
    Site.layout();

    // An address with a section (Ex: #download) opens at it
    const key = location.hash.replace("#", "");
    if (Site.sections[key]) Site.pageArea.after(0, function () { Site.scrollToSection(key); });
};
