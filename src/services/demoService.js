import data from "./demoData.json";

const publicPath = (path) =>
  (process.env.PUBLIC_URL || "").replace(/\/$/, "") + "/" + path;

const character = (item) => ({
  ...item,
  thumbnail: publicPath(item.thumbnail),
  homepage: (process.env.PUBLIC_URL || "") + "/characters/" + item.id,
  wiki: "https://en.wikipedia.org/wiki/" + encodeURIComponent(item.name.replaceAll(" ", "_")),
});

const comic = (item) => ({ ...item, thumbnail: publicPath(item.thumbnail) });

const findById = (items, id) => {
  const item = items.find((entry) => entry.id === Number(id));
  if (!item) throw new Error("Demo record not found");
  return item;
};

export const demoService = {
  getAllCharacters(offset = 210) {
    const start = Math.max(0, offset - 210);
    return data.characters.slice(start, start + 9).map(character);
  },
  getCharacterByName(name) {
    const prefix = name.trim().toLowerCase();
    return prefix
      ? data.characters.filter((item) => item.name.toLowerCase().startsWith(prefix)).map(character)
      : [];
  },
  getCharacter(id) {
    return character(findById(data.characters, id));
  },
  getRandomCharacter() {
    return character(data.characters[Math.floor(Math.random() * data.characters.length)]);
  },
  getAllComics(offset = 10) {
    const start = Math.max(0, offset - 10);
    return data.comics.slice(start, start + 8).map(comic);
  },
  getComic(id) {
    return comic(findById(data.comics, id));
  },
};
