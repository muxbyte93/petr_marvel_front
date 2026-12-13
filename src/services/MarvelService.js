import { useCallback } from "react";
import { useHttp } from "../hooks/http.hook";
import { demoService } from "./demoService";

export const isDemoMode = !process.env.REACT_APP_MARVEL_PUBLIC_KEY;

const _transformCharacter = (char) => {
  return {
    id: char.id,
    name: char.name,
    description: char.description
      ? `${char.description.slice(0, 210)}...`
      : "There is no description for this character",
    thumbnail: char.thumbnail.path + "." + char.thumbnail.extension,
    homepage: char.urls[0].url,
    wiki: char.urls[1].url,
    comics: char.comics.items,
  };
};

const _transformComics = (comics) => {
  return {
    id: comics.id,
    title: comics.title,
    name: comics.title,
    description: comics.description || "There is no description",
    pageCount: comics.pageCount
      ? `${comics.pageCount} p.`
      : "No information about the number of pages",
    thumbnail: comics.thumbnail.path + "." + comics.thumbnail.extension,
    language: comics.textObjects[0]?.language || "en-us",
    price: comics.prices[0].price
      ? `${comics.prices[0].price}$`
      : "not available",
  };
};

const useMarvelService = () => {
  const { request: httpRequest, clearError, process: requestProcess, setProcess } = useHttp();

  const _apiBase = "https://gateway.marvel.com:443/v1/public/";
  // ЗДЕСЬ БУДЕТ ВАШ КЛЮЧ, ЭТОТ КЛЮЧ МОЖЕТ НЕ РАБОТАТЬ
  const publicKey = process.env.REACT_APP_MARVEL_PUBLIC_KEY || "";
  const _apiKey = "apikey=" + encodeURIComponent(publicKey);
  const _baseOffset = 210;

  const local = useCallback(async (method, ...args) => {
    setProcess("loading");
    try {
      return demoService[method](...args);
    } catch (error) {
      setProcess("error");
      throw error;
    }
  }, [setProcess]);

  const request = useCallback(async (url) => {
    if (!publicKey) {
      setProcess("error");
      throw new Error("Set REACT_APP_MARVEL_PUBLIC_KEY before starting the application");
    }
    return httpRequest(url);
  }, [httpRequest, publicKey, setProcess]);

  const getAllCharacters = async (offset = _baseOffset) => {
    if (isDemoMode) return local("getAllCharacters", offset);
    const res = await request(
      `${_apiBase}characters?limit=9&offset=${offset}&${_apiKey}`
    );
    return res.data.results.map(_transformCharacter);
  };

  // Вариант модификации готового метода для поиска по имени.
  // Вызывать его можно вот так: getAllCharacters(null, name)

  // const getAllCharacters = async (offset = _baseOffset, name = '') => {
  //     const res = await request(`${_apiBase}characters?limit=9&offset=${offset}${name ? `&name=${name}` : '' }&${_apiKey}`);
  //     return res.data.results.map(_transformCharacter);
  // }

  // Или можно создать отдельный метод для поиска по имени

  const getCharacterByName = async (name) => {
    if (isDemoMode) return local("getCharacterByName", name);
    const res = await request(`${_apiBase}characters?name=${name}&${_apiKey}`);
    return res.data.results.map(_transformCharacter);
  };

  const getCharacter = useCallback(async (id) => {
    if (isDemoMode) return local("getCharacter", id);
    const res = await request(`${_apiBase}characters/${id}?${_apiKey}`);
    return _transformCharacter(res.data.results[0]);
  }, [local, request, _apiBase, _apiKey]);

  const getAllComics = async (offset = 0) => {
    if (isDemoMode) return local("getAllComics", offset);
    const res = await request(
      `${_apiBase}comics?orderBy=issueNumber&limit=8&offset=${offset}&${_apiKey}`
    );
    return res.data.results.map(_transformComics);
  };

  const getComic = async (id) => {
    if (isDemoMode) return local("getComic", id);
    const res = await request(`${_apiBase}comics/${id}?${_apiKey}`);
    return _transformComics(res.data.results[0]);
  };

  const getRandomCharacter = useCallback(async () => {
    if (isDemoMode) return local("getRandomCharacter");
    const id = Math.floor(Math.random() * (1011400 - 1011000) + 1011000);
    return getCharacter(id);
  }, [local, getCharacter]);


  return {
    clearError,
    process: requestProcess,
    setProcess,
    getAllCharacters,
    getCharacterByName,
    getCharacter,
    getRandomCharacter,
    getAllComics,
    getComic,
  };
};

export default useMarvelService;
