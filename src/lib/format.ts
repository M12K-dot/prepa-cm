// XAF : entiers uniquement, affichage « 12 500 FCFA ».
export function formatXaf(amount: number): string {
  if (!Number.isInteger(amount)) throw new Error("Montant XAF non entier");
  const digits = Math.abs(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${amount < 0 ? "-" : ""}${digits} FCFA`;
}

// SasPay attend une chaîne décimale : 2500 -> "2500.00".
export function toSaspayAmount(amount: number): string {
  if (!Number.isInteger(amount) || amount <= 0) throw new Error("Montant invalide");
  return `${amount}.00`;
}

// Montant renvoyé par SasPay ("2500.00" ou 2500) -> entier XAF, sans passer par un float.
export function fromSaspayAmount(value: string | number): number {
  const s = String(value).trim();
  const m = /^(\d+)(?:\.(\d{1,2}))?$/.exec(s);
  if (!m) throw new Error(`Montant SasPay illisible : ${s}`);
  if (m[2] && Number(m[2]) !== 0) throw new Error(`Montant XAF avec centimes : ${s}`);
  return Number(m[1]);
}

// Numéros camerounais -> E.164 (+2376XXXXXXXX). Renvoie null si invalide.
export function toE164Cameroon(input: string): string | null {
  const digits = input.replace(/[^\d+]/g, "").replace(/^00/, "+");
  const local = digits.startsWith("+237") ? digits.slice(4) : digits.startsWith("237") && digits.length === 12 ? digits.slice(3) : digits;
  return /^6\d{8}$/.test(local) ? `+237${local}` : null;
}

// Affichage : +237 6XX XX XX XX
export function formatPhone(e164: string): string {
  const l = e164.slice(4);
  return `+237 ${l.slice(0, 3)} ${l.slice(3, 5)} ${l.slice(5, 7)} ${l.slice(7, 9)}`;
}
