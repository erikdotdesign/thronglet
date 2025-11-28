import { scaleAndPositionNode, formatDate } from "./helpers";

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
  age: number,
  userName: string,
  userImg?: string
}) => {
  await figma.loadFontAsync({ family: "Press Start 2P", style: "Regular" });
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });
  const base64 = msg.img.split(",")[1];
  const data = figma.base64Decode(base64);
  const throngletImage = figma.createImage(data);

  // Create main card container
  const card = figma.createFrame();
  card.resize(440 * 2, 440 * 2);
  card.name = "Thronglet Card";
  card.fills = [{ type: "SOLID", color: { r: 0.95, g: 0.95, b: 0.95 } }];
  card.layoutMode = "VERTICAL";
  card.primaryAxisSizingMode = "AUTO";
  card.counterAxisSizingMode = "AUTO";
  card.paddingTop = 16;
  card.paddingBottom = 16;
  card.paddingLeft = 16;
  card.paddingRight = 16;
  card.itemSpacing = 12;
  card.cornerRadius = 16;
  card.strokeWeight = 2;
  card.strokes = [{ type: "SOLID", color: { r: 0.85, g: 0.85, b: 0.85 } }];

  // Thronglet Image
  const imgNode = figma.createRectangle();
  imgNode.fills = [{ type: "IMAGE", scaleMode: "FIT", imageHash: throngletImage.hash }];
  imgNode.resize(400, 200);
  imgNode.cornerRadius = 12;
  card.appendChild(imgNode);
  imgNode.layoutSizingHorizontal = "FILL";

  // Info text container
  const infoFrame = figma.createFrame();
  infoFrame.layoutMode = "VERTICAL";
  infoFrame.counterAxisSizingMode = "AUTO";
  infoFrame.primaryAxisSizingMode = "AUTO";
  infoFrame.itemSpacing = 6;
  // infoFrame.resize(400, 0); // auto height
  card.appendChild(infoFrame);
  infoFrame.layoutSizingHorizontal = "FILL";

  // Birth, Death, Age
  const birthText = figma.createText();
  birthText.characters = `Birth: ${formatDate(msg.birth)}`;
  birthText.fontSize = 16;
  birthText.lineHeight = {value: 24, unit: "PIXELS"};
  birthText.fontName = { family: "Press Start 2P", style: "Regular" };
  infoFrame.appendChild(birthText);
  birthText.layoutSizingHorizontal = "FILL";

  const deathText = figma.createText();
  deathText.characters = `Death: ${msg.death ? formatDate(msg.death) : "N/A"}`;
  deathText.fontSize = 16;
  deathText.lineHeight = {value: 24, unit: "PIXELS"};
  deathText.fontName = { family: "Press Start 2P", style: "Regular" };
  infoFrame.appendChild(deathText);
  deathText.layoutSizingHorizontal = "FILL";

  const ageText = figma.createText();
  ageText.characters = `Age: ${msg.age} days`;
  ageText.fontSize = 16;
  ageText.lineHeight = {value: 24, unit: "PIXELS"};
  ageText.fontName = { family: "Press Start 2P", style: "Regular" };
  infoFrame.appendChild(ageText);
  ageText.layoutSizingHorizontal = "FILL";

  // User info container
  const userFrame = figma.createFrame();
  userFrame.layoutMode = "HORIZONTAL";
  userFrame.counterAxisSizingMode = "AUTO";
  userFrame.primaryAxisSizingMode = "AUTO";
  userFrame.itemSpacing = 8;
  card.appendChild(userFrame);
  userFrame.layoutSizingHorizontal = "FILL";
  // userFrame.primaryAxisAlignItems = "CENTER";
  userFrame.counterAxisAlignItems = "CENTER";

  const currentUser = figma.currentUser;

  const userImage = currentUser && currentUser.photoUrl ? await figma.createImageAsync(currentUser.photoUrl) : null;

  const avatar = figma.createEllipse();
  avatar.resize(40, 40);
  avatar.fills = [{ type: "SOLID", color: { r: 228/255, g: 181/255, b: 66/255 } }, { type: "IMAGE", scaleMode: "FILL", imageHash: userImage ? userImage.hash : null }];
  userFrame.appendChild(avatar);

  const userNameText = figma.createText();
  userNameText.characters = currentUser ? currentUser.name : "Player Unknown";
  userNameText.fontSize = 14;
  userNameText.fontName = { family: "Press Start 2P", style: "Regular" };
  userFrame.appendChild(userNameText);
  userNameText.layoutSizingHorizontal = "FILL";

  scaleAndPositionNode(card, 1, 440 * 2);
  figma.currentPage.selection = [card];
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