import json
import tempfile
import unittest
from datetime import date
from pathlib import Path
from unittest.mock import patch

import sync_github_contributions as calendar


def snapshot_for(day):
    return {
        "login": calendar.LOGIN,
        "syncedAt": f"{day}T11:17:00Z",
        "days": [{"date": d, "count": 0, "level": 0} for d in calendar.calendar_dates(day)],
    }


class LastSuccessfulSync(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.addCleanup(self.directory.cleanup)
        self.path = Path(self.directory.name) / "calendar.json"
        self.local = snapshot_for(date(2025, 12, 31))
        self.path.write_text(json.dumps(self.local), encoding="utf-8")
        self.enterContext(patch.object(calendar, "SNAPSHOT", self.path))

    def test_offline_keeps_days_and_date(self):
        with patch.dict("os.environ", GITHUB_ACTIONS="false"), patch.object(calendar, "fetch", side_effect=OSError("offline")):
            calendar.sync()
        self.assertEqual(json.loads(self.path.read_text()), self.local)

    def test_partial_calendar_recovers_last_published_snapshot_in_ci(self):
        published = snapshot_for(date(2026, 1, 1))
        published["days"][-1].update(count=3, level=2)
        with patch.dict("os.environ", GITHUB_ACTIONS="true"), patch.object(calendar, "fetch", side_effect=["<table></table>", json.dumps(published)]):
            calendar.sync()
        self.assertEqual(json.loads(self.path.read_text()), published)

    def test_ci_does_not_replace_deployment_when_both_sources_are_unreachable(self):
        with patch.dict("os.environ", GITHUB_ACTIONS="true"), patch.object(calendar, "fetch", side_effect=OSError("offline")):
            with self.assertRaises(OSError):
                calendar.sync()
        self.assertEqual(json.loads(self.path.read_text()), self.local)
