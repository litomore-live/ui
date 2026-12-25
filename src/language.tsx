import {createContext, use} from 'react';

export const LanguageContext = createContext(false);

export function useText() {
	const isChinese = use(LanguageContext);
	return (en: string, zh: string) => (isChinese ? zh : en);
}
