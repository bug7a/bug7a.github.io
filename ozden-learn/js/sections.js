/* Bismillah */

/*

sections.js - the website of Ozden Learn v0.1

THE SECTIONS OF THE PAGE, from the top: the hero with the live demo, the idea of the app in one drawing, the sixteen
projects, what helps when a person is stuck, the own projects, the privacy, the downloads (before the first release: how
far it is), what it is made with, the footer. Every one is built with the helpers of site.js and the OzdenUI components in
the theme of the page: SmartButton, Tabs and PageControl, Tooltip, CodeEditor; the views (the cards, the lists, the
drawing) are plain basic.js objects.
- THE DEMO is the window of the app (app/demo.html, SITE_CONFIG.demoPage) in an iframe: what is written in it is kept
  nowhere and nothing is sent. The tabs over it open it at a scene (?scene=, app/scenes.js), the round buttons beside
  them give the page and the demo another theme: the demo goes on where it is. It waits for a click before it takes the
  mouse and the wheel, so the page scrolls over it. On a narrow window it is a picture of the app, made smaller.
- THE LIVING CARDS around the first words of the hero, and the warm ground behind them: live-cards.js.
- THE PROJECTS: their drawings are images/projects/<key>.svg, made by tools/make-drawings.js from the ones of the app.

Started Date: December 2026
Webpage: https://bug7a.github.io/ozden-learn/

Copyright 2026 Bugra Ozden <bugra.ozden@gmail.com> (https://bug7a.github.io/)
Licensed under the Apache License, Version 2.0
SPDX-License-Identifier: Apache-2.0

*/

"use strict";

const HERO = { logo: 72, gap: 18, demoSpace: 56, leadWidth: 620, spaces: [64, 40] };

const DEMO = {
    height: 642,
    smallestWidth: 1000, // a narrower frame shows the app at this width, made smaller
    chipHeight: 32,
    space: 24, // over the demo, when a button goes to it
    scenes: ["lesson", "game", "projects", "own"], // the scenes of app/scenes.js
    projects: { lesson: "dice", game: "snake" }, // the project of a scene, for the way from the demo into the app
};

// The round buttons of the themes. size: as high as the Tabs beside them
// ring: the chosen one has a line in the accent, as far from its edge as the line of the chosen tab
const THEME_BUTTON = {
    size: 36, gap: 6, dotSize: 12, ringSpace: 2, ringWidth: 1,
    lightFocusColor: "#2C74BD", // on the light page: a thin round ring needs a darker blue than the one of the kit
};

const WHY = { minWidth: 220, gap: [32, 24], iconSize: 20 }; // four in a line on a wide window
const FEATURE = { minWidth: 280, gap: [32, 40], iconSize: 20, titleSize: 15, textSize: 14 };
const SYSTEM_STATE = { minWidth: 220, gap: [24, 20] }; // four in a line: the browser and the three systems
const PRIVACY = { minWidth: 400, gap: [40, 28], iconSize: 20 };

// The projects in the order of the app (PROJECTS in its lessons/projects.js). width, height: the page of a project
const PROJECTS = ["hello", "table", "calculator", "dice", "tic-tac-toe", "counter", "clock", "stopwatch", "math-game", "colors",
    "letters", "average", "password", "rocket", "search", "snake"];
const PROJECT = { minWidth: 150, gap: [20, 28], width: 600, height: 420, round: 6 };

// The drawing of the idea: a code and the page it makes, both of this width; the page is 600 x 420 in the code
const IDEA = {
    codeWidth: 330, gap: 32, padding: [20, 18], codeSize: 15, lineHeight: 26, font: "Menlo, Consolas, 'DejaVu Sans Mono', monospace",
    page: { width: 600, height: 380 }, pageWidth: 678,
    die: { left: 240, top: 110, width: 140, height: 140 },
    space: 18, tick: 9, plate: 22, line: 1.5,
};
const MADE = { nameWidth: 190, rowPadding: [12, 10], round: 6, arrowSize: 14 };
const BUILD = { lines: 5, lineHeight: 20, paddingY: 8 };
const COPIED_MS = 1500;
const DOWNLOAD = { motion: 0.2 }; // s: the files of another system fade in
const FOOTER = { space: 40, narrowSpace: 32, logo: 20 };

// *** THE HERO: the name, one sentence, the downloads, the demo

Site.createHero = function () {
    const hero = Site.startSection("top", 0, HERO.spaces);
    hero.gap = HERO.demoSpace;
    const metaText = SITE_CONFIG.isReleased ? Site.fill(TX.hero.meta, { version: SITE_CONFIG.version }) : TX.hero.metaBefore;

        VGroup({ width: "100%", height: "auto", align: "center top", gap: HERO.gap, clipContent: 0 });

            const logo = Icon({ width: HERO.logo, height: HERO.logo, alt: "The logo of Ozden Learn" });
            logo.load(SITE_LOGO);

            const title = Label({ width: "100%", text: TX.hero.title, bold: 1, textColor: SITE_COLORS.text, textAlign: "center", css: { textWrap: "balance", letterSpacing: "-0.5px" } });
            title.role = "heading";
            title.aria = { level: 1 };

            const lead = Label({ width: "100%", text: TX.hero.text, textColor: SITE_COLORS.softText, textAlign: "center", lineHeight: SITE_TYPE.lineHeight, css: { maxWidth: HERO.leadWidth + "px", textWrap: "balance" } });

            HGroup({ width: "100%", height: "auto", align: "center center", gap: 10, wrap: 1, padding: [0, 6], clipContent: 0 });
                Site.createStartButton();
                if (SITE_CONFIG.isReleased) Site.createHeroDownload();
                else Site.createLargeButton({ labelText: TX.hero.demo, onClick: Site.scrollToDemo });
            endGroup();
            Site.createWideNote();

            Label({ width: "100%", text: metaText, fontSize: SITE_TYPE.small, textColor: SITE_COLORS.faintText, textAlign: "center", css: { textWrap: "balance" } });

        endGroup();

        Site.createLiveCards();
        const why = Site.createWhy();
        Site.createHeroGround(Site.sections.top, why);
        Site.demo = Site.createDemo();

    Site.endSection();

    Site.onLayout(function (isNarrow) {
        title.fontSize = isNarrow ? SITE_TYPE.narrowHero : SITE_TYPE.hero;
        lead.fontSize = isNarrow ? SITE_TYPE.narrowLead : SITE_TYPE.lead;
    });
};

// The main button: the app in this browser. Not on a narrow window: the lessons need a wider one
Site.createStartButton = function () {
    const button = Site.createLargeButton({ labelText: TX.hero.start, iconFile: siteIcon("pointer"), onClick: function () { Site.openApp(); } }, true);
    Site.onLayout(function (isNarrow) { button.visible = isNarrow ? 0 : 1; });
    return button;
};

// In the place of the start on a narrow window
Site.createWideNote = function () {
    const note = Label({ width: "100%", text: TX.hero.narrow, fontSize: SITE_TYPE.body, textColor: SITE_COLORS.text, textAlign: "center", css: { textWrap: "balance" } });
    Site.onLayout(function (isNarrow) { note.visible = isNarrow ? 1 : 0; });
    return note;
};

// The downloads of this computer (all of them on a phone, or when the system is not known)
Site.createHeroDownload = function () {
    const system = Site.system;
    const text = system ? Site.fill(TX.hero.downloadFor, { system: TX.download.systems[system] }) : TX.hero.download;
    return Site.createLargeButton({
        labelText: text,
        iconFile: siteIcon("download"),
        onClick: function () { Site.showDownloads(system || Site.downloadTabs.tabs.value); },
    });
};

// *** WHY OZDEN LEARN: its differences at the first look

Site.createWhy = function () {
    const why = Site.startGrid(WHY.minWidth, WHY.gap);
    why.role = "list";
    why.aria = { label: TX.why.label };
        TX.why.items.forEach(Site.createWhyItem);
    endGroup();
    return why;
};

// GROUP: an icon at the left of a name and its sentence
Site.createWhyItem = function (item) {
    const row = HGroup({ width: "auto", height: "auto", align: "left top", gap: 12, clipContent: 0 });
    row.role = "listitem";
        Site.createLineIcon(item.icon, WHY.iconSize);
        VGroup({ width: 1, height: "auto", grow: 1, align: "left top", gap: 4, clipContent: 0 });
            Label({ width: "100%", text: item.title, fontSize: FEATURE.titleSize, bold: 1, textColor: SITE_COLORS.text });
            Label({ width: "100%", text: item.text, fontSize: FEATURE.textSize, textColor: SITE_COLORS.softText, lineHeight: SITE_TYPE.lineHeight });
        endGroup();
    endGroup();
    return row;
};

// *** THE DEMO: the window of the app in the page

Site.createDemo = function () {
    const demo = { isActive: false, scene: DEMO.scenes[0] };

    demo.group = VGroup({ width: "100%", height: "auto", align: "left top", gap: 12, clipContent: 0 });

        HGroup({ width: "100%", height: "auto", align: "left center", gap: [16, 8], wrap: 1, clipContent: 0 });
            HGroup({ width: "auto", height: 28, align: "left center", gap: 8, clipContent: 0 });
                Box({ width: 7, height: 7, round: 4, color: SITE_COLORS.ok }); // the dot of a connection, as in the status bar
                Site.createEyebrow(TX.demo.label);
            endGroup();
            demo.sceneTabs = Site.createTabs({
                width: "auto",
                variant: "pill",
                tabs: DEMO.scenes.map(function (scene) { return { key: scene, text: TX.demo.sceneNames[scene] }; }),
                value: demo.scene,
                ariaLabel: TX.demo.scenes,
                onChange: function (self) { Site.showDemoScene(demo, self.value); },
            });
            Site.createThemeButtons();
        endGroup();

        demo.frameBox = startBox({ width: "100%", height: DEMO.height, border: 1, borderColor: SITE_COLORS.line, round: 8, clipContent: 1 });
            demo.cover = Site.createDemoCover(demo);
            Site.showDemoScene(demo, demo.scene);
        endBox();

        HGroup({ width: "100%", height: "auto", align: "left top", justify: "space-between", gap: 24, clipContent: 0, css: { marginTop: "4px" } });
            VGroup({ width: 1, height: "auto", grow: 1, align: "left top", gap: 4, clipContent: 0 });
                demo.lblTry = Site.createParagraph("", SITE_TYPE.body, SITE_COLORS.text);
                demo.note = Site.createParagraph(TX.demo.note, SITE_TYPE.small);
            endGroup();
            demo.btnOpen = Site.createButton({ labelText: TX.demo.open, iconFile: siteIcon("pointer"), onClick: function () { Site.openApp(DEMO.projects[demo.scene]); } });
        endGroup();

    endGroup();

    Site.tellDemoTry(demo);
    Site.onLayout(function (isNarrow) { Site.fitDemo(demo, isNarrow); });
    Site.onTheme(function (theme) {
        demo.frameBox.color = theme.ground;
        demo.chip.color = theme.ground;
        Site.paintDemo(demo);
    });
    return demo;
};

// GROUP: a round button for each theme, the one of the page is chosen
Site.createThemeButtons = function () {
    const group = HGroup({ width: "auto", height: "auto", align: "left center", gap: THEME_BUTTON.gap, clipContent: 0, shrink: 0 });
    group.role = "group";
    group.aria = { label: TX.demo.themes };
        Object.keys(SITE_THEMES).forEach(Site.createThemeButton);
    endGroup();
    return group;
};

// A small window of its theme: the ground, the accent in the middle, in the frame of the Tabs
Site.createThemeButton = function (key) {
    const theme = SITE_THEMES[key];
    const name = TX.demo.themeNames[key];
    const button = Site.createButton({
        width: THEME_BUTTON.size,
        height: THEME_BUTTON.size,
        labelText: "",
        iconFile: Site.createDot(theme.accent),
        ariaLabel: name,
        style: {
            box: { color: theme.ground, round: THEME_BUTTON.size / 2 },
            hover: { color: theme.ground },
            icon: { width: THEME_BUTTON.dotSize, height: THEME_BUTTON.dotSize, filter: "none" },
        },
        onClick: function () { Site.setTheme(key); },
    });
    Site.addHint(button, name, "top");
    Site.onTheme(function () {
        const isChosen = (key == Site.themeKey);
        button.aria = { pressed: isChosen };
        button.setStyle({
            box: { boxShadow: isChosen ? Site.createRing(theme) : "none" },
            focus: { ringColor: Site.getTheme().isLight ? THEME_BUTTON.lightFocusColor : "" },
        });
    });
    return button;
};

// The line of a chosen button: two shadows inside, the upper one is the room between the edge and the line
Site.createRing = function (theme) {
    const space = THEME_BUTTON.ringSpace;
    const line = space + THEME_BUTTON.ringWidth;
    return "inset 0 0 0 " + space + "px " + theme.ground + ", inset 0 0 0 " + line + "px " + theme.accent;
};

Site.createDot = function (color) {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12"><circle cx="6" cy="6" r="6" fill="' + color + '"/><\/svg>';
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
};

// The window of the app in the theme of the site, at a scene of app/scenes.js
Site.getDemoURL = function (scene) {
    return SITE_CONFIG.demoPage + "?lang=" + SITE_LANGUAGE.code + "&theme=" + Site.getTheme().appTheme + "&scene=" + scene;
};

// The theme of the site in the demo that is open: what the visitor did in it stays
Site.paintDemo = async function (demo) {
    const focused = document.activeElement;
    await Promise.all(Site.getDemoFrames(demo).map(Site.paintDemoFrame));
    // WHY: a search or a screen of the app takes the keyboard when it is drawn again; it stays on the button pressed
    if (demo.frame && document.activeElement == demo.frame) focused.focus({ preventScroll: true });
};

Site.paintDemoFrame = async function (frame) {
    const setDemoTheme = frame.contentWindow.setDemoTheme;
    if (setDemoTheme) await setDemoTheme(Site.getTheme().appTheme);
};

// The one that is seen and the one that is being made ready
Site.getDemoFrames = function (demo) {
    return [demo.frame, demo.nextFrame].filter(Boolean);
};

// The app starts again at another scene, in a frame of its own that is not seen yet.
// WHY not a new address for the same frame: it is white until the app has drawn itself, a flash on a dark page
// When the app does not come (the connection is lost) the scene that is seen stays.
Site.showDemoScene = function (demo, scene) {
    demo.scene = scene;
    Site.tellDemoTry(demo);
    if (demo.nextFrame) demo.nextFrame.remove();
    const frame = Site.createDemoFrame(Site.getDemoURL(scene));
    demo.nextFrame = frame;
    demo.frameBox.elem.insertBefore(frame, demo.cover.elem);
    Site.sizeDemoFrame(demo, frame);
    frame.addEventListener("demo-ready", function () { Site.changeDemoFrame(demo, frame); });
};

// What to try in the scene, under the demo
// WHY the question: the first scene is asked for before the text under the demo is made
Site.tellDemoTry = function (demo) {
    if (demo.lblTry) demo.lblTry.text = TX.demo.tries[demo.scene];
};

// The scene that is ready takes the place of the one that is seen
Site.changeDemoFrame = async function (demo, frame) {
    await Site.paintDemoFrame(frame); // another theme may be chosen since the scene was asked for
    if (demo.nextFrame != frame) return;
    const hadFocus = Boolean(demo.frame) && (document.activeElement == demo.frame);
    frame.style.opacity = "1";
    if (demo.frame) demo.frame.remove();
    demo.frame = frame;
    demo.nextFrame = null;
    Site.fitDemo(demo, Site.isNarrow);
    if (hadFocus) frame.contentWindow.focus();
    else if (document.activeElement == frame) frame.blur(); // WHY: Safari gives the keyboard to a text whose caret is set
};

Site.scrollToDemo = function () {
    const box = Site.pageArea.scrollBox.elem;
    const top = Site.demo.group.elem.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
    Site.scrollPageTo(top - DEMO.space);
};

// WHY an element made directly: basic.js has no frame of a page. It takes no mouse until the cover is clicked, and it is
// not seen until its scene is open (changeDemoFrame).
Site.createDemoFrame = function (appPage) {
    const frame = document.createElement("iframe");
    frame.src = appPage;
    frame.title = "Ozden Learn: " + TX.demo.label;
    frame.inert = true; // until the cover is clicked: the Tab key passes over it and the app takes no focus from the page
    frame.style.position = "absolute";
    frame.style.left = "0px";
    frame.style.top = "0px";
    frame.style.border = "0";
    frame.style.transformOrigin = "0 0";
    frame.style.pointerEvents = "none";
    frame.style.opacity = "0";
    return frame;
};

// GROUP: over the demo until a click: "Click to try it" at its bottom
Site.createDemoCover = function (demo) {
    const cover = VGroup({ left: 0, top: 0, width: "100%", height: "100%", align: "center bottom", padding: 20, clipContent: 0 });
    cover.cursor = "pointer";
    cover.role = "button";
    cover.tabIndex = 0;
    cover.aria = { label: TX.demo.click };

        demo.chip = HGroup({ width: "auto", height: DEMO.chipHeight, align: "center center", gap: 8, padding: [12, 0], border: 1, borderColor: SITE_COLORS.line, round: 4, clipContent: 0 });
            Site.createLineIcon("pointer", 14, 2);
            Label({ text: TX.demo.click, fontSize: SITE_TYPE.small, textColor: SITE_COLORS.text });
        endGroup();

    endGroup();

    cover.on("click", function () { Site.startDemo(demo); });
    cover.on("keydown", function (self, event) {
        if (event.key == "Enter" || event.key == " ") Site.startDemo(demo);
    });
    cover.onHoverChange(function (self, isOver) { demo.chip.borderColor = isOver ? SITE_COLORS.text : SITE_COLORS.line; });
    return cover;
};

// The click on the cover: from now on the mouse and the keys go to the app
Site.startDemo = function (demo) {
    if (Site.isNarrow) return;
    demo.isActive = true;
    Site.fitDemo(demo, Site.isNarrow);
    if (demo.frame) demo.frame.contentWindow.focus();
};

Site.getDemoScale = function (demo) {
    return Math.min(1, demo.frameBox.elem.clientWidth / DEMO.smallestWidth);
};

// The frame is as wide as its place, or the app at its smallest width made smaller (then only a picture)
Site.sizeDemoFrame = function (demo, frame) {
    const scale = Site.getDemoScale(demo);
    frame.style.width = Math.max(demo.frameBox.elem.clientWidth, DEMO.smallestWidth) + "px";
    frame.style.height = DEMO.height + "px";
    frame.style.transform = (scale < 1) ? "scale(" + scale + ")" : "none";
};

Site.fitDemo = function (demo, isNarrow) {
    Site.getDemoFrames(demo).forEach(function (frame) { Site.sizeDemoFrame(demo, frame); });
    const borders = demo.frameBox.elem.offsetHeight - demo.frameBox.elem.clientHeight;
    demo.frameBox.height = Math.round(DEMO.height * Site.getDemoScale(demo)) + borders;

    const isActive = demo.isActive && !isNarrow;
    if (demo.frame) {
        demo.frame.style.pointerEvents = isActive ? "auto" : "none";
        demo.frame.inert = !isActive;
    }
    demo.cover.visible = isActive ? 0 : 1;
    demo.cover.clickable = isNarrow ? 0 : 1;
    demo.chip.visible = isNarrow ? 0 : 1;
    demo.btnOpen.visible = isNarrow ? 0 : 1;
    demo.lblTry.visible = isNarrow ? 0 : 1;
    demo.note.text = isNarrow ? TX.demo.narrow : TX.demo.note;
};

// *** THE IDEA: the numbers of a code and the same numbers on its page, in one drawing

Site.createIdea = function () {
    Site.startSection("idea");
        Site.createHeading(TX.idea.title, TX.idea.intro);
        const figure = HGroup({ width: "100%", height: "auto", align: "left center", gap: IDEA.gap, wrap: 1, clipContent: 0 });
        figure.role = "img";
        figure.aria = { label: TX.idea.figure };
            Site.createIdeaCode();
            Site.createIdeaPage();
        endGroup();
    Site.endSection();
};

// GROUP: the lines of the code; a number stands on the color of its measure
Site.createIdeaCode = function () {
    const { left, top, width, height } = IDEA.die;
    const code = VGroup({ width: IDEA.codeWidth, height: "auto", align: "left top", padding: IDEA.padding, round: 6, color: SITE_COLORS.side, css: { maxWidth: "100%" } });
        Site.createCodeLine(TX.idea.comment, SITE_COLORS.softText);
        Site.createCodeLine("Icon({");
        Site.createNumberLine("left", left, SITE_COLORS.measureLeft);
        Site.createNumberLine("top", top, SITE_COLORS.measureTop);
        Site.createNumberLine("width", width, SITE_COLORS.measureSize);
        Site.createNumberLine("height", height, SITE_COLORS.measureSize);
        Site.createCodeLine("});");
    endGroup();
    Site.onLayout(function (isNarrow) { code.width = isNarrow ? "100%" : IDEA.codeWidth; });
    return code;
};

Site.createCodeText = function (text, textColor = SITE_COLORS.text) {
    return Label({ height: IDEA.lineHeight, plainText: text, fontFamily: IDEA.font, fontSize: IDEA.codeSize, lineHeight: IDEA.lineHeight + "px", textColor: textColor, css: { whiteSpace: "pre" } });
};

Site.createCodeLine = function (text, textColor) {
    return Site.createCodeText(text, textColor);
};

Site.createNumberLine = function (name, value, color) {
    HGroup({ hug: 1, align: "left center", gap: 0, clipContent: 0 });
        Site.createCodeText("    " + name + ": ");
        Site.createPlate(value, color);
        Site.createCodeText(",");
    endGroup();
};

// A number on the color of its measure, in the code and on the page
Site.createPlate = function (value, color) {
    return Label({
        height: IDEA.plate, plainText: String(value), fontFamily: IDEA.font, fontSize: IDEA.codeSize, lineHeight: IDEA.plate + "px",
        color: color, textColor: SITE_COLORS.onMeasure, round: 3, css: { padding: "0 5px", whiteSpace: "pre" },
    });
};

// BOX: the page of the code with a die and its four measures, as large as its place allows
Site.createIdeaPage = function () {
    const { width, height } = IDEA.page;
    const frame = startBox({ width: IDEA.pageWidth, height: height, border: 1, borderColor: SITE_COLORS.line, round: 6, clipContent: 1, color: "whitesmoke", css: { maxWidth: "100%" } });
        // The page has light colors in both themes, as in the app, so the measures take the ones of the light look
        const stage = startBox({ left: 0, top: 0, width: width, height: height, color: "transparent", css: { transformOrigin: "0 0" } });
            const die = Icon({ left: IDEA.die.left, top: IDEA.die.top, width: IDEA.die.width, height: IDEA.die.height, alt: "" });
            die.load("images/die.png");
            Site.drawMeasures();
        endBox();
    endBox();

    Site.onLayout(function () {
        const scale = frame.elem.clientWidth / width;
        stage.css = { transform: "scale(" + scale + ")" };
        frame.height = Math.round(height * scale);
    });
    return frame;
};

Site.drawMeasures = function () {
    const { left, top, width, height } = IDEA.die;
    const { measureLeft, measureTop, measureSize } = LIGHT_SHADES;
    const under = top + height + IDEA.space;
    Site.drawMeasure({ left: 0, top: top + height / 2, length: left, value: left, color: measureLeft });
    Site.drawMeasure({ left: left + width / 2, top: 0, length: top, value: top, color: measureTop, isDown: true });
    Site.drawMeasure({ left: left, top: under, length: width, value: width, color: measureSize });
    Site.drawMeasure({ left: left + width + IDEA.space, top: top, length: height, value: height, color: measureSize, isDown: true });
};

// A line with an end at each side and its number in the middle
Site.drawMeasure = function ({ left, top, length, value, color, isDown = false }) {
    const drawLine = function (along, across, long, thick) {
        if (isDown) Box({ left: left + across, top: top + along, width: thick, height: long, color: color });
        else Box({ left: left + along, top: top + across, width: long, height: thick, color: color });
    };
    drawLine(0, 0, length, IDEA.line);
    drawLine(0, -IDEA.tick / 2, IDEA.line, IDEA.tick);
    drawLine(length - IDEA.line, -IDEA.tick / 2, IDEA.line, IDEA.tick);
    const plate = Site.createPlate(value, color);
    plate.textColor = LIGHT_SHADES.onMeasure;
    plate.left = isDown ? left : left + length / 2;
    plate.top = isDown ? top + length / 2 : top;
    plate.css = { transform: "translate(-50%, -50%)" };
};

// *** THE PROJECTS: their small drawings, their names, what is new in each

Site.createProjects = function () {
    Site.startSection("projects");
        Site.createHeading(TX.projects.title, TX.projects.intro);
        const grid = Site.startGrid(PROJECT.minWidth, PROJECT.gap);
        // WHY: four in a line, so sixteen of them leave no hole; two on a phone
        Site.onLayout(function (isNarrow) { grid.css = { gridTemplateColumns: "repeat(" + (isNarrow ? 2 : 4) + ", minmax(0, 1fr))" }; });
        grid.role = "list";
            PROJECTS.forEach(Site.createProjectCard);
        endGroup();
    Site.endSection();
};

// GROUP: a project of the list. On a window with room for the lessons it opens its lesson
Site.createProjectCard = function (key, index) {
    const card = VGroup({ width: "auto", height: "auto", align: "left top", clipContent: 0 });
    card.role = "listitem";
        const face = Site.createProjectFace(key, index);
    endGroup();
    const openLesson = function () { if (!Site.isNarrow) Site.openApp(key); };
    Site.makeLink(face, "", Site.fill(TX.projects.open, { title: TX.projects.names[key].title }), openLesson);
    face.onHoverChange(function (self, isOver) {
        face.drawing.css = { boxShadow: "0 0 0 1px " + ((isOver && !Site.isNarrow) ? SITE_COLORS.softText : SITE_COLORS.line) };
    });
    Site.onLayout(function (isNarrow) {
        face.clickable = isNarrow ? 0 : 1;
        face.role = isNarrow ? "group" : "link";
        face.tabIndex = isNarrow ? -1 : 0;
    });
    return card;
};

// GROUP: the drawing of a project over its name and what is new in it
Site.createProjectFace = function (key, index) {
    const { title, text } = TX.projects.names[key];
    const face = VGroup({ width: "100%", height: "auto", align: "left top", gap: 4, round: PROJECT.round, clipContent: 0 });
        const drawing = Icon({ width: "100%", height: "auto", alt: "", round: PROJECT.round, css: { aspectRatio: PROJECT.width + " / " + PROJECT.height, marginBottom: "8px", boxShadow: "0 0 0 1px " + SITE_COLORS.line } });
        drawing.load("images/projects/" + key + ".svg");
        Label({ width: "100%", text: (index + 1) + ". " + title, fontSize: FEATURE.titleSize, bold: 1, textColor: SITE_COLORS.text });
        Label({ width: "100%", text: text, fontSize: FEATURE.textSize, textColor: SITE_COLORS.softText });
    endGroup();
    face.drawing = drawing;
    return face;
};

// *** WHEN A PERSON IS STUCK, and THE OWN PROJECTS: six things each

Site.createHelp = function () {
    Site.createFeatureSection("help", TX.help);
};

Site.createOwn = function () {
    Site.createFeatureSection("own", TX.own);
};

Site.createFeatureSection = function (key, texts) {
    Site.startSection(key);
        Site.createHeading(texts.title, texts.intro);
        Site.startGrid(FEATURE.minWidth, FEATURE.gap);
            texts.items.forEach(Site.createFeature);
        endGroup();
    Site.endSection();
};

// GROUP: an icon, a name and two lines, under a quiet line
Site.createFeature = function (item) {
    const feature = VGroup({ width: "auto", height: "auto", align: "left top", gap: 10, clipContent: 0, css: { paddingTop: "18px" } });
    feature.border = [0, 1, 0, 0];
    feature.borderColor = SITE_COLORS.quietLine;

        Site.createLineIcon(item.icon, FEATURE.iconSize);
        Label({ width: "100%", text: item.title, fontSize: FEATURE.titleSize, bold: 1, textColor: SITE_COLORS.text });
        Label({ width: "100%", text: item.text, fontSize: FEATURE.textSize, textColor: SITE_COLORS.softText, lineHeight: SITE_TYPE.lineHeight });

    endGroup();
    return feature;
};

// *** THE PRIVACY

Site.createPrivacy = function () {
    Site.startSection("privacy");
        Site.createHeading(TX.privacy.title, TX.privacy.intro);
        Site.startGrid(PRIVACY.minWidth, PRIVACY.gap);
            Site.getPrivacyItems().forEach(Site.createPrivacyItem);
        endGroup();
    Site.endSection();
};

// Until the first release the source, the last item, is not open yet
Site.getPrivacyItems = function () {
    if (SITE_CONFIG.isReleased) return TX.privacy.items;
    const last = TX.privacy.items[TX.privacy.items.length - 1];
    return TX.privacy.items.slice(0, -1).concat({ title: last.title, text: TX.privacy.itemsBefore.openSource });
};

// GROUP: a check in the green of the app, its name and its sentence
Site.createPrivacyItem = function (item) {
    const row = HGroup({ width: "auto", height: "auto", align: "left top", gap: 14, clipContent: 0 });
        Site.createLineIcon("done", PRIVACY.iconSize, 1.8, "ok");
        VGroup({ width: 1, height: "auto", grow: 1, align: "left top", gap: 6, clipContent: 0 });
            Label({ width: "100%", text: item.title, fontSize: FEATURE.titleSize, bold: 1, textColor: SITE_COLORS.text });
            Label({ width: "100%", text: item.text, fontSize: FEATURE.textSize, textColor: SITE_COLORS.softText, lineHeight: SITE_TYPE.lineHeight });
        endGroup();
    endGroup();
    return row;
};

// *** DOWNLOAD: a tab for each system, its files and its note; the build from the source

Site.createDownloads = function () {
    Site.startSection("download");
        if (SITE_CONFIG.isReleased) {
            Site.createHeading(TX.download.title, Site.fill(TX.download.intro, { version: SITE_CONFIG.version }));
            Site.createSystemTabs();
            Site.createInBrowser();
            Site.createSourceBuild();
        } else {
            Site.createHeading(TX.download.titleBefore, TX.download.introBefore);
            Site.createBeforeRelease();
        }
    Site.endSection();
};

// GROUP: the start in the browser, and where the code is kept there
Site.createInBrowser = function () {
    VGroup({ width: "100%", height: "auto", align: "left top", gap: 14, clipContent: 0 });
        Site.createStartButton();
        Site.createParagraph(TX.download.keep, SITE_TYPE.body);
    endGroup();
};

// GROUP: before the first release: how far the app is in the browser and on each system, and the start
Site.createBeforeRelease = function () {
    Site.startGrid(SYSTEM_STATE.minWidth, SYSTEM_STATE.gap);
        TX.download.states.forEach(Site.createSystemState);
    endGroup();
    Site.createInBrowser();
};

// GROUP: a system and how the app was tried there, under a quiet line
Site.createSystemState = function (item) {
    const state = VGroup({ width: "auto", height: "auto", align: "left top", gap: 4, clipContent: 0, css: { paddingTop: "14px" } });
    state.border = [0, 1, 0, 0];
    state.borderColor = SITE_COLORS.quietLine;
        Label({ width: "100%", text: item.title, fontSize: FEATURE.titleSize, bold: 1, textColor: SITE_COLORS.text });
        Label({ width: "100%", text: item.text, fontSize: FEATURE.textSize, textColor: SITE_COLORS.softText, lineHeight: SITE_TYPE.lineHeight });
    endGroup();
    return state;
};

// GROUP: a tab for each system, the files of the open one under it
Site.createSystemTabs = function () {
    const firstSystem = Site.system || SITE_CONFIG.systems[0];
    VGroup({ width: "100%", height: "auto", align: "left top", gap: 20, clipContent: 0 });
        Site.downloadTabs = Site.createTabs({
            width: "100%",
            tabs: SITE_CONFIG.systems.map(function (system) { return { key: system, text: TX.download.systems[system] }; }),
            value: firstSystem,
            ariaLabel: TX.download.title,
            onChange: function (self) { Site.downloadPages.open(self.value); },
        });
        // The pages under the tabs: as high as the open one, no swipe (the tabs change them)
        Site.downloadPages = PageControl({ width: "100%", height: "auto", transition: "fade", motion: DOWNLOAD.motion, swipe: 0, keyboard: 0, pages: SITE_CONFIG.systems, value: firstSystem, ariaLabel: TX.download.title });
        SITE_CONFIG.systems.forEach(function (system) {
            Site.downloadPages.startPage(system);
                Site.createSystemPanel(system);
            Site.downloadPages.endPage();
        });
        Site.createTextLink(TX.download.allVersions, SITE_CONFIG.releasesURL);
    endGroup();
};

// GROUP: the files of a system (the first one is the main button) and what the system asks the first time
Site.createSystemPanel = function (system) {
    const panel = VGroup({ width: "100%", height: "auto", align: "left top", gap: 16, clipContent: 0 });
        HGroup({ width: "100%", height: "auto", align: "left center", gap: 10, wrap: 1, clipContent: 0 });
            SITE_CONFIG.downloads[system].forEach(function (file, index) { Site.createFileButton(file, index == 0); });
        endGroup();
        Site.createParagraph(TX.download.notes[system], SITE_TYPE.small);
    endGroup();
    return panel;
};

Site.createFileButton = function (file, isMain) {
    const name = TX.download.files[file.key];
    const type = file.type ? " (" + file.type + ")" : "";
    const size = file.size ? " · " + file.size : "";
    const url = SITE_CONFIG.releasesURL + "/download/v" + SITE_CONFIG.version + "/" + Site.fill(file.file, { version: SITE_CONFIG.version });
    return Site.createLargeButton({
        labelText: name + type + size,
        iconFile: siteIcon("download"),
        onClick: function () { basic.go(url); },
    }, isMain);
};

// The tab of a system, then the section in view
Site.showDownloads = function (system) {
    Site.downloadTabs.tabs.setValue(system);
    Site.scrollToSection("download");
};

// GROUP: the commands of a build from the source, in the code editor of the app (read only)
Site.createSourceBuild = function () {
    const commands = [
        "git clone " + SITE_CONFIG.repositoryURL + ".git",
        "cd ozden-learn",
        "cargo install tauri-cli --locked",
        TX.download.sourceComment,
        "cd src-tauri && cargo tauri build -- --locked",
    ].join("\n");

    VGroup({ width: "100%", height: "auto", align: "left top", gap: 12, clipContent: 0, css: { marginTop: "12px" } });

        HGroup({ width: "100%", height: "auto", align: "left center", gap: 8, clipContent: 0 });
            Label({ width: 1, grow: 1, text: TX.download.sourceTitle, fontSize: SITE_TYPE.lead, bold: 1, textColor: SITE_COLORS.text });
            const btnCopy = Site.createButton({ labelText: "", iconFile: siteIcon("copy"), ariaLabel: TX.download.copy });
            Site.addHint(btnCopy, TX.download.copy, "top");
        endGroup();

        Site.createParagraph(TX.download.sourceText, SITE_TYPE.small);

        const editor = CodeEditor({
            width: "100%",
            height: BUILD.lines * BUILD.lineHeight + BUILD.paddingY * 2 + 2,
            value: commands,
            language: "bash",
            readOnly: 1,
            showLineNumbers: 0,
            styleName: Site.getTheme().styleName,
            ariaLabel: TX.download.sourceTitle,
        });

    endGroup();

    Site.onTheme(function (theme) { editor.setTheme(theme.styleName); });

    btnCopy.on("click", function () { Site.copyCommands(btnCopy, commands); });
};

Site.copyCommands = function (button, commands) {
    navigator.clipboard.writeText(commands).then(function () {
        button.tooltip.hideHint();
        const bubble = Tooltip.show(button, TX.download.copied, Tooltip.looks[Site.getTheme().styleName], "top");
        button.after(COPIED_MS, function () { bubble.remove(); });
    }).catch(function (error) { console.warn("Copy:", error); });
};

// *** MADE WITH

Site.createMadeWith = function () {
    Site.startSection("made");
        Site.createHeading(TX.made.title, TX.made.intro);
        VGroup({ width: "100%", height: "auto", align: "left top", gap: 2, clipContent: 0 });
            TX.made.items.forEach(function (item, index) { Site.createMadeWithRow(item, SITE_CONFIG.madeWithURLs[index]); });
        endGroup();
    Site.endSection();
};

// GROUP: a row that opens its address (the name above its sentence on a narrow window)
Site.createMadeWithRow = function (item, url) {
    const row = HGroup({ width: "100%", height: "auto", align: "left center", gap: [16, 4], wrap: 1, padding: MADE.rowPadding, round: MADE.round, clipContent: 0 });
    Site.makeLink(row, url, item.name + ": " + url);

        const name = Label({ text: item.name, fontSize: FEATURE.titleSize, bold: 1, textColor: SITE_COLORS.text, shrink: 0 });
        Label({ width: 1, grow: 1, text: item.text, fontSize: FEATURE.textSize, textColor: SITE_COLORS.softText, lineHeight: SITE_TYPE.lineHeight });
        Site.createLineIcon("external", MADE.arrowSize, 2);

    endGroup();

    row.onHoverChange(function (self, isOver) { row.color = isOver ? SITE_COLORS.hover : "transparent"; });
    Site.onLayout(function (isNarrow) { name.width = isNarrow ? "100%" : MADE.nameWidth; });
    return row;
};

// *** THE FOOTER: the name, the author, the AI tools that helped with the app and with the page, the license, the source

Site.createFooter = function () {
    const footer = VGroup({ width: "100%", height: "auto", align: "center top", clipContent: 0 });
    const inner = VGroup({ width: "100%", height: "auto", align: "left top", gap: 14, clipContent: 0 });
    inner.css = { maxWidth: SITE_SIZE.contentWidth + "px" };
    inner.border = [0, 1, 0, 0];
    inner.borderColor = SITE_COLORS.quietLine;

        HGroup({ width: "100%", height: "auto", align: "left center", gap: 10, clipContent: 0 });
            const logo = Icon({ width: FOOTER.logo, height: FOOTER.logo, alt: "" });
            logo.load(SITE_LOGO);
            Label({ text: "Ozden Learn", fontSize: SITE_TYPE.body, bold: 1, textColor: SITE_COLORS.text });
            if (SITE_CONFIG.isReleased) Label({ text: SITE_CONFIG.version, fontSize: SITE_TYPE.small, textColor: SITE_COLORS.faintText });
        endGroup();

        HGroup({ width: "100%", height: "auto", align: "left center", gap: [20, 6], wrap: 1, clipContent: 0 });
            Site.createTextLink(TX.footer.author, SITE_CONFIG.authorURL);
            Site.createTextLink(TX.footer.claude, SITE_CONFIG.claudeCodeURL);
            Site.createTextLink(TX.footer.license, SITE_CONFIG.licenseURL);
            if (SITE_CONFIG.isReleased) Site.createTextLink(TX.footer.source, SITE_CONFIG.repositoryURL);
        endGroup();

        HGroup({ width: "100%", height: "auto", align: "left center", gap: [20, 6], wrap: 1, clipContent: 0 });
            Label({ text: TX.footer.family, fontSize: SITE_TYPE.small, textColor: SITE_COLORS.faintText });
            Site.createTextLink(TX.footer.database, SITE_CONFIG.databaseURL);
            Site.createTextLink(TX.footer.transfer, SITE_CONFIG.transferURL);
        endGroup();

    endGroup();
    endGroup();

    Site.onLayout(function (isNarrow) {
        footer.padding = [isNarrow ? SITE_SIZE.narrowSide : SITE_SIZE.side, 0];
        inner.padding = [0, isNarrow ? FOOTER.narrowSpace : FOOTER.space];
    });
    return footer;
};
