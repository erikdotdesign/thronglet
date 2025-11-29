import { formatDate, figmaRGB, positionNode, capitalize } from "./helpers";

figma.showUI(__html__, { themeColors: true, width: 704, height: 704 });

const saveToStorage = async (key: string, value: any) => {
  await figma.clientStorage.setAsync(key, value);
};

const loadFromStorage = async (key: string) => {
  const value = await figma.clientStorage.getAsync(key);
  figma.ui.postMessage({ type: "storage-loaded", key, value });
};

const shareThronglet = async (msg: { 
  img: string, 
  birth: number, 
  death: number, 
  nurtured: number,
  age: number,
  userName: string,
  userImg?: string
}) => {
  await figma.loadFontAsync({ family: "Press Start 2P", style: "Regular" });
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });
  const base64 = msg.img.split(",")[1];
  const data = figma.base64Decode(base64);
  const throngletImage = figma.createImage(data);
  const currentUser = figma.currentUser;
  
  const COLOR_BROWN = figmaRGB(70,60,50);
  const COLOR_BORDER_OUTER = figmaRGB(231, 192, 161);
  const COLOR_BORDER_MIDDLE = figmaRGB(192, 160, 135);
  const COLOR_BORDER_INNER = figmaRGB(174, 147, 120);
  const FONT_NAME = { family: "Press Start 2P", style: "Regular" };
  const CARD_WIDTH = 880;
  const CARD_HEIGHT = 1312;

  // Container
  const container = figma.createFrame();
  container.resize(CARD_WIDTH, CARD_HEIGHT);
  container.fills = [];
  container.strokes = [];
  container.clipsContent = false;

  // Card container
  const card = figma.createFrame();
  card.name = "card";
  card.resize(CARD_WIDTH, CARD_HEIGHT);
  card.layoutMode = "VERTICAL";
  card.clipsContent = false;
  card.fills = [];
  card.strokes = [];
  container.appendChild(card);

  const cardBackground = figma.createFrame();
  cardBackground.name = "card__background";
  cardBackground.constraints = { horizontal: "MIN", vertical: "MIN" };
  cardBackground.resize(CARD_WIDTH, CARD_HEIGHT);
  cardBackground.fills = [];
  cardBackground.strokes = [];
  cardBackground.clipsContent = false;
  card.appendChild(cardBackground);
  cardBackground.layoutPositioning = "ABSOLUTE";

  const cardBgBase = figma.createRectangle();
  cardBgBase.resize(CARD_WIDTH, CARD_HEIGHT);
  cardBgBase.fills = [{ type: "SOLID", color: COLOR_BROWN }];
  cardBgBase.strokeWeight = 16;
  cardBgBase.strokeAlign = "OUTSIDE";
  cardBgBase.strokes = [{ type: "SOLID", color: COLOR_BORDER_OUTER }];
  cardBgBase.cornerRadius = 8;
  cardBackground.appendChild(cardBgBase);

  const cardBgMiddleBorder = figma.createRectangle();
  cardBgMiddleBorder.resize(CARD_WIDTH, CARD_HEIGHT);
  cardBgMiddleBorder.fills = [];
  cardBgMiddleBorder.strokeWeight = 16;
  cardBgMiddleBorder.strokeAlign = "CENTER";
  cardBgMiddleBorder.strokes = [{ type: "SOLID", color: COLOR_BORDER_MIDDLE }];
  cardBgMiddleBorder.cornerRadius = 8;
  cardBackground.appendChild(cardBgMiddleBorder);

  const cardBgInnerBorder = figma.createRectangle();
  cardBgInnerBorder.resize(CARD_WIDTH, CARD_HEIGHT);
  cardBgInnerBorder.fills = [];
  cardBgInnerBorder.strokeWeight = 8;
  cardBgInnerBorder.strokeAlign = "INSIDE";
  cardBgInnerBorder.strokes = [{ type: "SOLID", color: COLOR_BORDER_INNER }];
  cardBgInnerBorder.cornerRadius = 8;
  cardBackground.appendChild(cardBgInnerBorder);


  // Card contents
  const cardContents = figma.createFrame();
  cardContents.name = "card__contents";
  cardContents.resize(CARD_WIDTH, CARD_HEIGHT);
  cardContents.clipsContent = false;
  cardContents.fills = [];
  cardContents.layoutMode = "VERTICAL";
  cardContents.primaryAxisSizingMode = "AUTO";
  cardContents.counterAxisSizingMode = "AUTO";
  cardContents.primaryAxisAlignItems = "SPACE_BETWEEN";
  cardContents.counterAxisAlignItems = "CENTER";
  cardContents.cornerRadius = 16;
  cardContents.strokeWeight = 16;
  cardContents.paddingTop = 72;
  cardContents.paddingBottom = 72;
  cardContents.paddingLeft = 72;
  cardContents.paddingRight = 72;
  cardContents.strokes = [];
  card.appendChild(cardContents);
  cardContents.layoutSizingHorizontal = "FILL";
  cardContents.layoutSizingVertical = "FILL";

  // Card title
  const cardTitleContainer = figma.createFrame();
  cardTitleContainer.layoutMode = "VERTICAL";
  cardTitleContainer.counterAxisSizingMode = "AUTO";
  cardTitleContainer.primaryAxisSizingMode = "AUTO";
  cardTitleContainer.primaryAxisAlignItems = "CENTER";
  cardTitleContainer.fills = [];
  cardTitleContainer.strokes = [];
  cardTitleContainer.paddingTop = 72;
  cardContents.appendChild(cardTitleContainer);
  cardTitleContainer.layoutSizingHorizontal = "FILL";
  cardTitleContainer.layoutSizingVertical = "HUG";

  const titleText = figma.createText();
  const userName = currentUser && currentUser.name ? currentUser.name : "Player Unknown";
  titleText.characters = `${userName}'s Thronglet`;
  titleText.fontSize = 32;
  titleText.lineHeight = {value: 56, unit: "PIXELS"};
  titleText.textAlignHorizontal = "CENTER";
  titleText.textAlignVertical = "TOP";
  titleText.fontName = FONT_NAME;
  titleText.fills = [{type: "SOLID", color: { r: 1, g: 1, b: 1 }}];
  titleText.strokes = [];
  cardTitleContainer.appendChild(titleText);
  titleText.layoutSizingHorizontal = "FILL";
  titleText.layoutSizingVertical = "HUG";
  
  // Card image
  const cardImageContainer = figma.createFrame();
  cardImageContainer.layoutMode = "VERTICAL";
  cardImageContainer.counterAxisSizingMode = "AUTO";
  cardImageContainer.primaryAxisSizingMode = "AUTO";
  cardImageContainer.primaryAxisAlignItems = "CENTER";
  cardImageContainer.counterAxisAlignItems = "CENTER";
  cardImageContainer.fills = [];
  cardImageContainer.strokes = [];
  cardContents.appendChild(cardImageContainer);
  cardImageContainer.layoutSizingHorizontal = "FILL";
  cardImageContainer.layoutSizingVertical = "HUG";

  const cardImage = figma.createRectangle();
  cardImage.fills = [{ type: "IMAGE", scaleMode: "FIT", imageHash: throngletImage.hash }];
  cardImage.resize(340, 340);
  cardImageContainer.appendChild(cardImage);

  // Card stats
  const cardStatsContainer = figma.createFrame();
  cardStatsContainer.layoutMode = "VERTICAL";
  cardStatsContainer.counterAxisSizingMode = "AUTO";
  cardStatsContainer.primaryAxisSizingMode = "AUTO";
  cardStatsContainer.primaryAxisAlignItems = "CENTER";
  cardStatsContainer.itemSpacing = 88;
  cardStatsContainer.fills = [];
  cardStatsContainer.strokes = [];
  cardContents.appendChild(cardStatsContainer);
  cardStatsContainer.layoutSizingHorizontal = "FILL";
  cardStatsContainer.layoutSizingVertical = "HUG";

  let stats = ["birth", "nurtured", "age"];
  if (msg.death) stats = ["birth", "death", "age"];

  for (let i = 0; i < stats.length; i ++) {
    const stat = stats[i] as "birth" | "death" | "nurtured" | "age";
    const cardStatContainer = figma.createFrame();
    cardStatContainer.layoutMode = "HORIZONTAL";
    cardStatContainer.counterAxisSizingMode = "AUTO";
    cardStatContainer.primaryAxisSizingMode = "AUTO";
    cardStatContainer.primaryAxisAlignItems = "SPACE_BETWEEN";
    cardStatContainer.counterAxisAlignItems = "CENTER";
    cardStatContainer.fills = [];
    cardStatContainer.strokes = [];
    cardStatsContainer.appendChild(cardStatContainer);
    cardStatContainer.layoutSizingHorizontal = "FILL";
    cardStatContainer.layoutSizingVertical = "HUG";

    const statLabelText = figma.createText();
    statLabelText.characters = `${capitalize(stat)}:`;
    statLabelText.fontSize = 24;
    statLabelText.lineHeight = {value: 24, unit: "PIXELS"};
    statLabelText.textAlignHorizontal = "LEFT";
    statLabelText.textAlignVertical = "CENTER";
    statLabelText.fontName = FONT_NAME;
    statLabelText.fills = [{type: "SOLID", color: { r: 1, g: 1, b: 1 }}];
    statLabelText.strokes = [];
    cardStatContainer.appendChild(statLabelText);

    const statValueText = figma.createText();
    statValueText.characters = stat === "age" ? `${msg[stat]}` : formatDate(msg[stat] as number);
    statValueText.fontSize = 16;
    statValueText.lineHeight = {value: 24, unit: "PIXELS"};
    statValueText.textAlignHorizontal = "RIGHT";
    statValueText.textAlignVertical = "CENTER";
    statValueText.fontName = FONT_NAME;
    statValueText.fills = [{type: "SOLID", color: { r: 1, g: 1, b: 1 }}];
    statValueText.strokes = [];
    cardStatContainer.appendChild(statValueText);
  }

  const linkText = figma.createText();
  linkText.characters = "(C) 1994 Tuckersoft LTD";
  linkText.textCase = "UPPER";
  linkText.textDecoration = "UNDERLINE";
  linkText.hyperlink = { type: "URL", value: "https://www.figma.com/community/plugin/1569339488017584009" };
  linkText.fontSize = 16;
  linkText.lineHeight = {value: 24, unit: "PIXELS"};
  linkText.textAlignHorizontal = "CENTER";
  linkText.textAlignVertical = "CENTER";
  linkText.fontName = FONT_NAME;
  linkText.fills = [{type: "SOLID", color: { r: 1, g: 1, b: 1 }}];
  linkText.strokes = [];
  cardContents.appendChild(linkText);
  linkText.layoutSizingHorizontal = "FILL";
  linkText.layoutSizingVertical = "HUG";

  // User photo
  const USER_PHOTO_SIZE = 112;
  const userPhotoGroup = figma.createFrame();
  userPhotoGroup.resize(USER_PHOTO_SIZE, USER_PHOTO_SIZE);
  userPhotoGroup.x = 384;
  userPhotoGroup.y = -56;
  userPhotoGroup.clipsContent = false;
  container.appendChild(userPhotoGroup);

  const userImage = currentUser && currentUser.photoUrl ? await figma.createImageAsync(currentUser.photoUrl) : null;
  const userPhotoBase = figma.createRectangle();
  userPhotoBase.resize(USER_PHOTO_SIZE, USER_PHOTO_SIZE);
  userPhotoBase.fills = [{ type: "SOLID", color: COLOR_BROWN }, ...(userImage ? [{ type: "IMAGE", scaleMode: "FILL", imageHash: userImage.hash }] : []) as Paint[]];
  userPhotoBase.strokeWeight = 16;
  userPhotoBase.strokeAlign = "OUTSIDE";
  userPhotoBase.strokes = [{ type: "SOLID", color: COLOR_BORDER_OUTER }];
  userPhotoBase.cornerRadius = 4;
  userPhotoGroup.appendChild(userPhotoBase);

  const userPhotoMiddleBorder = figma.createRectangle();
  userPhotoMiddleBorder.resize(USER_PHOTO_SIZE, USER_PHOTO_SIZE);
  userPhotoMiddleBorder.fills = [];
  userPhotoMiddleBorder.strokeWeight = 16;
  userPhotoMiddleBorder.strokeAlign = "CENTER";
  userPhotoMiddleBorder.strokes = [{ type: "SOLID", color: COLOR_BORDER_MIDDLE }];
  userPhotoMiddleBorder.cornerRadius = 4;
  userPhotoGroup.appendChild(userPhotoMiddleBorder);

  const userPhotoInnerBorder = figma.createRectangle();
  userPhotoInnerBorder.resize(USER_PHOTO_SIZE, USER_PHOTO_SIZE);
  userPhotoInnerBorder.fills = [];
  userPhotoInnerBorder.strokeWeight = 8;
  userPhotoInnerBorder.strokeAlign = "INSIDE";
  userPhotoInnerBorder.strokes = [{ type: "SOLID", color: COLOR_BORDER_INNER }];
  userPhotoInnerBorder.cornerRadius = 4;
  userPhotoGroup.appendChild(userPhotoInnerBorder);

  positionNode(container);
  container.name = `${userName}'s Thronglet`;
  figma.currentPage.selection = [container];
  figma.notify(`Thronglet card added!`);
};

const handlers: Record<string, (msg: any) => void | Promise<void>> = {
  "share-thronglet": (msg) => shareThronglet(msg.value),
  "save-storage": (msg) => saveToStorage(msg.key, msg.value),
  "load-storage": (msg) => loadFromStorage(msg.key)
};

figma.ui.onmessage = async (msg) => {
  const handler = handlers[msg.type];
  if (handler) {
    await handler(msg);
  }
};