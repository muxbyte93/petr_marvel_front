import { demoService } from "./demoService";

test("character pagination has no duplicates and terminates", () => {
  const a = demoService.getAllCharacters();
  const b = demoService.getAllCharacters(219);
  expect(a).toHaveLength(9);
  expect(b).toHaveLength(3);
  expect(new Set([...a, ...b].map(x => x.id)).size).toBe(12);
  expect(demoService.getAllCharacters(228)).toEqual([]);
});

test("character search and route lookup are consistent", () => {
  const result = demoService.getCharacterByName("  spider ");
  expect(result).toHaveLength(1);
  expect(demoService.getCharacter(String(result[0].id))).toEqual(result[0]);
  expect(demoService.getCharacterByName("unknown")).toEqual([]);
  expect(demoService.getCharacterByName("")).toEqual([]);
  expect(() => demoService.getCharacter(-1)).toThrow("Demo record not found");
});

test("random record comes from the actual local catalogue", () => {
  const c = demoService.getRandomCharacter();
  expect(demoService.getCharacter(c.id)).toEqual(c);
  expect(c.thumbnail).toContain("/demo/character-");
});

test("comics pagination and detail records are consistent", () => {
  const a = demoService.getAllComics();
  const b = demoService.getAllComics(18);
  expect(a).toHaveLength(8);
  expect(b).toHaveLength(2);
  expect(demoService.getAllComics(26)).toEqual([]);
  expect(demoService.getComic(a[0].id)).toEqual(a[0]);
  expect(a[0].name).toBe(a[0].title);
  expect(() => demoService.getComic(-1)).toThrow("Demo record not found");
});
