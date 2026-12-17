// Steam 游戏用数字 App ID，任天堂游戏用商店网址中 products/ 后的名称。
// 对应的商店封面放在 public/images/games/，文件名为 <id>.jpg。
type GameGroup = {
  category: string;
  games: { id: string; title: string; allAchievements?: number }[];
};

export const gameGroups: GameGroup[] = [
  {
    category: 'Souls & Soulslikes',
    games: [
      { id: '570940', title: 'Dark Souls' },
      { id: '335300', title: 'Dark Souls II' },
      { id: '374320', title: 'Dark Souls III', allAchievements: 43 },
      { id: '1245620', title: 'Elden Ring', allAchievements: 42 },
      { id: '814380', title: 'Sekiro: Shadows Die Twice', allAchievements: 34 },
      { id: '1627720', title: 'Lies of P', allAchievements: 53 },
      { id: '1448440', title: 'Wo Long: Fallen Dynasty' },
    ],
  },
  {
    category: 'Action',
    games: [
      { id: '2358720', title: 'Black Myth: Wukong', allAchievements: 81 },
      { id: '2138710', title: 'Sifu' },
      { id: '1593500', title: 'God of War', allAchievements: 37 },
      { id: '1446780', title: 'Monster Hunter Rise' },
      { id: '582010', title: 'Monster Hunter: World' },
      { id: '2246340', title: 'Monster Hunter Wilds' },
      { id: '1371980', title: 'No Rest for the Wicked' },
    ],
  },
  {
    category: 'Metroidvanias',
    games: [
      { id: '367520', title: 'Hollow Knight', allAchievements: 63 },
      { id: '1030300', title: 'Hollow Knight: Silksong' },
      { id: '387290', title: 'Ori and the Blind Forest: Definitive Edition' },
      { id: '1057090', title: 'Ori and the Will of the Wisps' },
      { id: '1672810', title: 'MIO: Memories in Orbit' },
      { id: '2751000', title: 'Prince of Persia: The Lost Crown' },
      { id: '813230', title: 'Animal Well' },
    ],
  },
  {
    category: 'Nintendo',
    games: [
      { id: 'the-legend-of-zelda-breath-of-the-wild-switch', title: 'The Legend of Zelda: Breath of the Wild' },
      { id: 'the-legend-of-zelda-tears-of-the-kingdom-switch', title: 'The Legend of Zelda: Tears of the Kingdom' },
      { id: 'super-mario-odyssey-switch', title: 'Super Mario Odyssey' },
      { id: 'pokemon-pokopia-switch-2', title: 'Pokémon Pokopia' },
      { id: 'kirby-and-the-forgotten-land-switch', title: 'Kirby and the Forgotten Land' },
      { id: 'rhythm-heaven-groove-switch', title: 'Rhythm Heaven Groove' },
    ],
  },
  {
    category: 'Roguelikes & Deckbuilders',
    games: [
      { id: '1145360', title: 'Hades', allAchievements: 49 },
      { id: '1145350', title: 'Hades II' },
      { id: '646570', title: 'Slay the Spire' },
      { id: '2868840', title: 'Slay the Spire 2' },
      { id: '1102190', title: 'Monster Train' },
      { id: '1942280', title: 'Brotato' },
    ],
  },
  {
    category: 'Survival & Simulation',
    games: [
      { id: '457140', title: 'Oxygen Not Included' },
      { id: '322330', title: 'Don’t Starve Together' },
      { id: '105600', title: 'Terraria' },
      { id: '413150', title: 'Stardew Valley' },
      { id: '2285550', title: 'Doloc Town' },
      { id: '1868140', title: 'Dave the Diver' },
      { id: '289070', title: 'Sid Meier’s Civilization VI' },
    ],
  },
  {
    category: 'Platformers & Puzzles',
    games: [
      { id: '268910', title: 'Cuphead' },
      { id: '504230', title: 'Celeste' },
      { id: '26800', title: 'Braid' },
      { id: '1931770', title: 'Chants of Sennaar', allAchievements: 25 },
      { id: '1240210', title: 'There Is No Game: Wrong Dimension' },
      { id: '316610', title: 'A Good Snowman Is Hard to Build' },
      { id: '4160210', title: 'The Artisan of Glimmith' },
    ],
  },
  {
    category: 'Story & Adventure',
    games: [
      { id: '1222140', title: 'Detroit: Become Human' },
      { id: '960910', title: 'Heavy Rain' },
      { id: '1216710', title: 'Cyber Manhunt' },
      { id: '1161170', title: 'The Rewinder' },
      { id: '260230', title: 'Valiant Hearts: The Great War' },
    ],
  },
  {
    category: 'Co-op & Multiplayer',
    games: [
      { id: '1426210', title: 'It Takes Two', allAchievements: 20 },
      { id: '1222700', title: 'A Way Out' },
      { id: '2001120', title: 'Split Fiction' },
      { id: '1172470', title: 'Apex Legends' },
      { id: '1237970', title: 'Titanfall 2' },
    ],
  },
];
