// Age check used by signup (customer, seller), the first-login age gate and the Admin "add delivery boy" form.
export function parseDob(str) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str || "");
  if (!m) return { ok: false, msg: "Please enter your full date of birth." };
  const y = +m[1], mo = +m[2], d = +m[3], dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return { ok: false, msg: "This date is not valid." };
  const n = new Date(), ny = n.getFullYear(), nm = n.getMonth() + 1, nd = n.getDate();
  const age = ny - y - (nm < mo || (nm === mo && nd < d) ? 1 : 0);
  if (age < 0) return { ok: false, msg: "Date of birth cannot be in the future." };
  if (age > 110) return { ok: false, msg: "Please enter your correct date of birth." };
  return { ok: true, y, age, date: dt };
}
