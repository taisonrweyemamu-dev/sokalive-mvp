const EAT_TIMEZONE = "Africa/Dar_es_Salaam";

export function formatKickoffEAT(utcIsoString) {
  try {
    const date = new Date(utcIsoString);
    return new Intl.DateTimeFormat("sw-TZ", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: EAT_TIMEZONE,
    }).format(date);
  } catch {
    return "--:--";
  }
}

export function formatTodayLabelEAT() {
  try {
    return new Intl.DateTimeFormat("sw-TZ", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: EAT_TIMEZONE,
    }).format(new Date());
  } catch {
    return "Leo";
  }
}