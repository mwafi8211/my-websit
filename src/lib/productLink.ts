export const productHash = (id: number) => `#/p/${id}`;

export const productIdFromHash = (): number | null => {
  const match = window.location.hash.match(/^#\/p\/(\d+)(?:$|[/?])/);
  return match ? Number(match[1]) : null;
};

export const productUrl = (id: number) =>
  `${window.location.origin}${window.location.pathname}${productHash(id)}`;
