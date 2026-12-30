// Age checks used by signup (customer, seller), the first-login age gate and the Admin "add delivery boy" form.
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

// Compares the birth year typed in the email address (e.g. riya2009@..., rahul.07@...) with the declared date of birth.
export function emailAgeCheck(email, declaredYear) {
  const local = String(email || "").split("@")[0].toLowerCase(), cy = new Date().getFullYear();
  const four = [...local.matchAll(/(?:^|[^0-9])((?:19[3-9]\d|20[0-4]\d))(?![0-9])/g)].map((m) => +m[1]).filter((v) => v <= cy);
  if (four.length) {
    const h = four[0];
    if (Math.abs(h - declaredYear) > 1) return { block: `Your email address contains the year ${h}, but you entered ${declaredYear} as your birth year. Please enter your correct date of birth or use a different email.` };
    return {};
  }
  const two = local.match(/(?:^|[^0-9])(\d{2})(?![0-9])/);
  if (two) {
    const yy = +two[1], h = yy <= cy % 100 ? 2000 + yy : 1900 + yy;
    if (h > cy - 18 && Math.abs(h - declaredYear) > 1) return { ask: `Your email address contains the number ${two[1]}. Is this the year you were born (${h})?\n\nPress OK for Yes, Cancel for No.` };
  }
  return {};
}
