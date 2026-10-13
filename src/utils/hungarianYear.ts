type YearSuffix = "in" | "from" | "adjective";

// The suffix follows the last pronounced part of the number, not its last digit alone.
const ones = ["es", "es", "es", "as", "es", "ös", "os", "es", "as", "es"] as const;
const tens = ["es", "es", "as", "as", "es", "es", "as", "es", "as", "es"] as const;

export function formatHungarianYear(year: number, suffix: YearSuffix): string {
    if (!Number.isInteger(year) || year < 1000 || year > 9999) {
        throw new RangeError("Expected a four-digit year.");
    }

    const ending = year % 10 !== 0
        ? ones[year % 10]
        : year % 100 !== 0
            ? tens[Math.floor(year / 10) % 10]
            : year % 1000 !== 0 ? "as" : "es";
    const backVowel = ending === "as" || ending === "os";
    const rag = suffix === "adjective" ? ending
        : suffix === "in" ? (backVowel ? "ban" : "ben")
            : backVowel ? "tól" : "től";

    return `${year}-${rag}`;
}

export function formatHungarianAcademicYear(startYear: number): string {
    const endYear = formatHungarianYear(startYear + 1, "adjective");
    const article = String(startYear).startsWith("1") || String(startYear).startsWith("5") ? "Az" : "A";
    return `${article} ${startYear}/${endYear} tanévben`;
}
