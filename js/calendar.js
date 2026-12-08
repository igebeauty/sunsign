window.SUNSIGNS = window.SUNSIGNS || {};

(function () {
  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function toIsoYmd(year, md) {
    return String(year) + pad2(md.month) + pad2(md.day);
  }

  function getUpcomingConceptionDates(signId) {
    var def = window.SUNSIGNS.SIGNS[signId];
    var now = new Date();
    var currentYear = now.getFullYear();

    var wrapsYear = def.conceptionUntil.month < def.conceptionFrom.month;
    var startYear = currentYear;
    var endYear = wrapsYear ? currentYear + 1 : currentYear;

    var candidateEnd = new Date(
      endYear,
      def.conceptionUntil.month - 1,
      def.conceptionUntil.day
    );
    if (candidateEnd < now) {
      startYear += 1;
      endYear += 1;
    }

    return {
      startYear: startYear,
      endYear: endYear,
      start: def.safeCoreFrom,
      end: def.safeCoreUntil,
    };
  }

  window.SUNSIGNS.buildGoogleCalendarUrl = function (signId, lang) {
    var S = window.SUNSIGNS;
    var def = S.SIGNS[signId];
    var copy = S.getSignCopy(lang, signId);
    var ui = S.getUI(lang);
    var dates = getUpcomingConceptionDates(signId);

    var wrapsCore = def.safeCoreUntil.month < def.safeCoreFrom.month;
    var coreEndYear = wrapsCore ? dates.startYear + 1 : dates.startYear;
    var startYmd = toIsoYmd(dates.startYear, def.safeCoreFrom);
    var endObj = new Date(coreEndYear, def.safeCoreUntil.month - 1, def.safeCoreUntil.day + 1);
    var endYmd =
      String(endObj.getFullYear()) + pad2(endObj.getMonth() + 1) + pad2(endObj.getDate());

    var title = ui.appTitle + ': ' + copy.name + ' (' + ui.conceptionDates + ')';
    var fullWindow =
      S.formatMonthDay(lang, def.conceptionFrom, true) +
      ' \u2013 ' +
      S.formatMonthDay(lang, def.conceptionUntil, true);
    var yearText =
      dates.endYear !== dates.startYear
        ? dates.startYear + '\u2013' + dates.endYear
        : String(dates.startYear);
    var details =
      copy.name + ' \u00b7 ' + ui.safeWindowLabel + ' (' + fullWindow + ', ' + yearText + '). ' + copy.childMatch;

    var params = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      dates: startYmd + '/' + endYmd,
      details: details,
    });

    return 'https://calendar.google.com/calendar/render?' + params.toString();
  };

  window.SUNSIGNS.downloadIcsFile = function (signId, lang) {
    var S = window.SUNSIGNS;
    var def = S.SIGNS[signId];
    var copy = S.getSignCopy(lang, signId);
    var ui = S.getUI(lang);
    var dates = getUpcomingConceptionDates(signId);

    var wrapsCore = def.safeCoreUntil.month < def.safeCoreFrom.month;
    var coreEndYear = wrapsCore ? dates.startYear + 1 : dates.startYear;
    var startYmd = toIsoYmd(dates.startYear, def.safeCoreFrom);
    var endObj = new Date(coreEndYear, def.safeCoreUntil.month - 1, def.safeCoreUntil.day + 1);
    var endYmd =
      String(endObj.getFullYear()) + pad2(endObj.getMonth() + 1) + pad2(endObj.getDate());

    var uid = 'sunsigns-' + signId + '-' + startYmd + '@sunsigns.app';
    var stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    var summary = ui.appTitle + ': ' + copy.name + ' (' + ui.safeWindowLabel + ')';
    var description = (copy.childMatch || '').replace(/\n/g, ' ');

    var ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Sunsigns//Cosmic Baby Planner//EN',
      'BEGIN:VEVENT',
      'UID:' + uid,
      'DTSTAMP:' + stamp,
      'DTSTART;VALUE=DATE:' + startYmd,
      'DTEND;VALUE=DATE:' + endYmd,
      'SUMMARY:' + summary,
      'DESCRIPTION:' + description,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    var blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = 'sunsigns-' + signId + '-conception.ics';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  };
})();
