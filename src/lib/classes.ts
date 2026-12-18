// Classes proposées dans une liste (l'élève ne tape plus sa classe) : chaque libellé est reconnu par classFromText (épreuves de séquence).
export const CLASS_NAMES = [
  "CM2", "6e", "5e", "4e", "3e",
  "2nde A", "2nde C",
  "1ère A", "1ère C", "1ère D", "1ère E", "1ère TI",
  "Tle A", "Tle C", "Tle D", "Tle E", "Tle TI",
  "Form 1", "Form 2", "Form 3", "Form 4", "Form 5", "Lower Sixth", "Upper Sixth",
  "Technique", "Supérieur / concours",
] as const;

export const isClassName = (v: string): boolean => (CLASS_NAMES as readonly string[]).includes(v);
