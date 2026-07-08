const LIBRE_TRANSLATE_URLS = [
  'https://libretranslate.de/translate',
  'https://de.libretranslate.com/translate',
  'https://translate.terraprint.co/translate',
];
const CACHE_PREFIX = 'aone-translations';

const collectStringValues = (value, acc = []) => {
  if (typeof value === 'string') {
    acc.push(value);
    return acc;
  }

  if (Array.isArray(value)) {
    value.forEach((item) => collectStringValues(item, acc));
    return acc;
  }

  if (value && typeof value === 'object') {
    Object.values(value).forEach((child) => collectStringValues(child, acc));
  }

  return acc;
};

const buildTranslatedValue = (value, translated, indexRef) => {
  if (typeof value === 'string') {
    return translated[indexRef.current++] ?? value;
  }

  if (Array.isArray(value)) {
    return value.map((item) => buildTranslatedValue(item, translated, indexRef));
  }

  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, childValue]) => [
        key,
        buildTranslatedValue(childValue, translated, indexRef),
      ])
    );
  }

  return value;
};

const chunkArray = (items, size) => {
  const chunks = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
};

const normalizeTranslatedText = (value) => {
  if (typeof value === 'string') {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map((item) => normalizeTranslatedText(item)).filter(Boolean);
  }

  if (value && typeof value === 'object') {
    if (typeof value.text === 'string') {
      return value.text;
    }

    if (Array.isArray(value.translations)) {
      const first = value.translations.find((entry) => typeof entry?.text === 'string');
      return first?.text || '';
    }
  }

  return '';
};

const requestTranslation = async (chunk, targetLang) => {
  let lastError;

  for (const url of LIBRE_TRANSLATE_URLS) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          q: chunk,
          source: 'en',
          target: targetLang,
          format: 'text',
        }),
      });

      if (!response.ok) {
        throw new Error(`Translation request failed with status ${response.status}`);
      }

      const data = await response.json();
      const translatedTexts = Array.isArray(data?.translatedText)
        ? data.translatedText
        : typeof data?.translatedText === 'string'
          ? [data.translatedText]
          : Array.isArray(data)
            ? data.map((item) => normalizeTranslatedText(item)).filter(Boolean)
            : Array.isArray(data?.translations)
              ? data.translations.map((item) => normalizeTranslatedText(item)).filter(Boolean)
              : [];

      if (translatedTexts.length) {
        return translatedTexts;
      }
    } catch (error) {
      lastError = error;
      console.warn(`LibreTranslate request failed for ${url}`, error);
    }
  }

  throw lastError || new Error('LibreTranslate is unavailable');
};

export const translateContent = async (sourceContent, targetLang, fallbackContent = sourceContent) => {
  if (!targetLang || targetLang === 'en') {
    return sourceContent;
  }

  const cacheKey = `${CACHE_PREFIX}-${targetLang}`;
  const cached = typeof window !== 'undefined' ? window.localStorage.getItem(cacheKey) : null;

  if (cached) {
    try {
      return JSON.parse(cached);
    } catch {
      window.localStorage.removeItem(cacheKey);
    }
  }

  const strings = collectStringValues(sourceContent);
  if (!strings.length) {
    return fallbackContent || sourceContent;
  }

  const chunks = chunkArray(strings, 25);
  const translatedChunks = [];

  for (const chunk of chunks) {
    try {
      const translatedTexts = await requestTranslation(chunk, targetLang);
      translatedChunks.push(...translatedTexts);
    } catch (error) {
      console.error('LibreTranslate failed, falling back to the localized defaults.', error);
      return fallbackContent || sourceContent;
    }
  }

  const indexRef = { current: 0 };
  const translatedContent = buildTranslatedValue(sourceContent, translatedChunks, indexRef);

  if (typeof window !== 'undefined' && translatedContent) {
    window.localStorage.setItem(cacheKey, JSON.stringify(translatedContent));
  }

  return translatedContent;
};
