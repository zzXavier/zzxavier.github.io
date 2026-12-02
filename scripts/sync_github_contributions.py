"""Refresh the public GitHub calendar used by the static homepage."""

import json
import os
import re
import tempfile
from datetime import datetime, timedelta, timezone
from html.parser import HTMLParser
from http.client import HTTPException
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen


LOGIN = "zzXavier"
CALENDAR_URL = f"https://github.com/users/{LOGIN}/contributions"
SNAPSHOT = Path(__file__).resolve().parents[1] / "public/data/github-contributions.json"
PUBLISHED_URL = "https://zzxavier.github.io/data/github-contributions.json"


def fetch(url):
    request = Request(url, headers={"User-Agent": "zzXavier-homepage", "Accept-Language": "en-US"})
    with urlopen(request, timeout=20) as response:
        return response.read().decode("utf-8")


def calendar_dates(end):
    # GitHub columns run Sunday to Saturday, including the current partial week.
    start = end - timedelta(weeks=23, days=(end.weekday() + 1) % 7)
    return [(start + timedelta(days=i)).isoformat() for i in range((end - start).days + 1)]


class ContributionParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.cells = {}
        self.counts = {}
        self.tooltip = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "td" and "ContributionCalendar-day" in (attrs.get("class") or "").split() and "data-date" in attrs:
            self.cells[attrs["data-date"]] = (attrs["id"], int(attrs["data-level"]))
        elif tag == "tool-tip":
            self.tooltip = attrs.get("for")

    def handle_data(self, data):
        if self.tooltip:
            match = re.match(r"(No|[\d,]+) contributions? on\b", data.strip())
            if match:
                count = match[1]
                self.counts[self.tooltip] = 0 if count == "No" else int(count.replace(",", ""))

    def handle_endtag(self, tag):
        if tag == "tool-tip":
            self.tooltip = None


def verify(snapshot):
    end = datetime.fromisoformat(snapshot["syncedAt"].replace("Z", "+00:00")).date()
    days = snapshot["days"]
    if snapshot["login"] != LOGIN or [day["date"] for day in days] != calendar_dates(end):
        raise ValueError("Incomplete contribution calendar")
    for day in days:
        count, level = day["count"], day["level"]
        if type(count) is not int or count < 0 or type(level) is not int or not 0 <= level <= 4:
            raise ValueError(f"Invalid contribution count or level for {day['date']}")
        if (count == 0) != (level == 0):
            raise ValueError(f"Contribution count and level disagree for {day['date']}")
    return snapshot


def read_github():
    now = datetime.now(timezone.utc)
    parser = ContributionParser()
    parser.feed(fetch(CALENDAR_URL))
    parser.close()
    days = []
    for day in calendar_dates(now.date()):
        cell_id, level = parser.cells[day]
        days.append({"date": day, "count": parser.counts[cell_id], "level": level})
    return verify({"login": LOGIN, "syncedAt": now.strftime("%Y-%m-%dT%H:%M:%SZ"), "days": days})


def last_snapshot():
    local = verify(json.loads(SNAPSHOT.read_text(encoding="utf-8")))
    if os.environ.get("GITHUB_ACTIONS") != "true":
        return local
    # A fresh Actions checkout may be older than yesterday's deployment.
    try:
        published = verify(json.loads(fetch(PUBLISHED_URL)))
    except HTTPError as error:
        if error.code == 404:  # First deployment
            return local
        raise
    return max((local, published), key=lambda snapshot: snapshot["syncedAt"])


def sync():
    try:
        snapshot = read_github()
    except (OSError, HTTPException, ValueError, KeyError) as error:
        print(f"GitHub calendar unavailable ({error}). Restoring the last successful sync.")
        snapshot = last_snapshot()
    SNAPSHOT.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile("w", encoding="utf-8", dir=SNAPSHOT.parent, delete=False) as output:
        json.dump(snapshot, output, indent=2)
        output.write("\n")
    pending = Path(output.name)
    pending.chmod(0o644)
    pending.replace(SNAPSHOT)
    print(f"{len(snapshot['days'])} days for @{LOGIN}, synced {snapshot['syncedAt']}")


if __name__ == "__main__":
    sync()
