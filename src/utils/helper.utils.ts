import countries from "./countries.utils";

export const getCountryCodeByName = (name: string): string => {
  const match = countries.find(
    c => c?.name?.toLowerCase() === name?.toLowerCase(),
  );
  return match?.code || 'IN'; // default fallback
};

export const getFlagUrl = (code: string) =>
  `https://flagcdn.com/w40/${code?.toLowerCase()}.png`;