// originally from https://github.com/miketheprogrammer/xml-escape

export default function (string: unknown, ignore?: string): string | undefined {
  const escapeMap = {
    '>': '&gt;',
    '<': '&lt;',
    "'": '&apos;',
    '"': '&quot;',
    '&': '&amp;',
  };

  if (string === null || string === undefined) return;

  const cleanedIgnore = (ignore || '').replace(/[^&"<>']/g, '');
  const pattern = '([&"<>\'])'.replace(new RegExp(`[${cleanedIgnore}]`, 'g'), '');

  const text =
    typeof string === 'string'
      ? string
      : typeof string === 'object'
        ? JSON.stringify(string)
        : String(string as number | boolean | bigint | symbol);

  return text.replace(
    new RegExp(pattern, 'g'),
    (_str: string, item: string) => escapeMap[item as keyof typeof escapeMap]
  );
}
