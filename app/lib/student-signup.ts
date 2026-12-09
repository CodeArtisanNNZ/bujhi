export const genderOptions = ["female", "male", "nonbinary", "other", "prefer_not_to_say"] as const;
export const studentFields = ["school_name", "location", "age", "gender", "next_midterm_date", "next_final_date"] as const;

export function dhakaToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka", year: "numeric", month: "2-digit", day: "2-digit"
  }).format(new Date());
}

export function studentSignupDetails(body: Record<string, unknown>, today = dhakaToday()) {
  const data: Record<string, string | number> = {};
  for (const field of studentFields) {
    const raw = body[field];
    if (raw === undefined || raw === null || raw === "") continue;
    if (typeof raw !== "string" && !(field === "age" && typeof raw === "number"))
      throw new Error("Invalid student profile field.");
    const value = String(raw).trim();
    if (!value) continue;
    if (field === "age") {
      if (!/^\d{1,3}$/.test(value) || Number(value) < 1 || Number(value) > 120)
        throw new Error("Enter an age in whole years between 1 and 120.");
      data.age = Number(value);
    } else if (field === "gender") {
      if (!genderOptions.some(option => option === value)) throw new Error("Choose a listed gender option.");
      data[field] = value;
    } else if (field === "school_name" || field === "location") {
      if (value.length > (field === "school_name" ? 160 : 100)) throw new Error("School name or location is too long.");
      data[field] = value;
    } else {
      const date = new Date(value + "T00:00:00Z");
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(date.getTime()) ||
          date.toISOString().slice(0,10) !== value || value < today)
        throw new Error("Choose today or a future exam date.");
      data[field] = value;
    }
  }
  return data;
}
