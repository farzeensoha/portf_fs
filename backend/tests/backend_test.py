"""Backend API tests for Farzeen Portfolio."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://portfolio-admin-hub-13.preview.emergentagent.com").rstrip("/")
# fallback to frontend .env
if not BASE_URL or "localhost" in BASE_URL:
    with open("/app/frontend/.env") as f:
        for line in f:
            if line.startswith("REACT_APP_BACKEND_URL="):
                BASE_URL = line.split("=", 1)[1].strip().rstrip("/")
ADMIN_PASSWORD = "farzeen@admin2026"
API = f"{BASE_URL}/api"


@pytest.fixture(scope="session")
def admin_token():
    r = requests.post(f"{API}/admin/login", json={"password": ADMIN_PASSWORD}, timeout=15)
    assert r.status_code == 200, r.text
    tok = r.json().get("token")
    assert tok
    return tok


@pytest.fixture
def admin_headers(admin_token):
    return {"X-Admin-Token": admin_token}


# ---------- Health / Public ----------
def test_health():
    r = requests.get(f"{API}/health", timeout=15)
    assert r.status_code == 200
    assert r.json().get("status") == "ok"


def test_profile_no_id_leak():
    r = requests.get(f"{API}/profile", timeout=15)
    assert r.status_code == 200
    data = r.json()
    assert "_id" not in data
    assert data.get("name") == "Farzeen Soha"
    assert data.get("email") == "sohafarzeen@gmail.com"


@pytest.mark.parametrize("section,expected_min", [
    ("hero-images", 2), ("experiences", 2), ("education", 1),
    ("events", 2), ("certifications", 3), ("projects", 3), ("skills", 12),
])
def test_section_list(section, expected_min):
    r = requests.get(f"{API}/{section}", timeout=15)
    assert r.status_code == 200, r.text
    items = r.json()
    assert isinstance(items, list)
    assert len(items) >= expected_min, f"{section}: got {len(items)}"
    for it in items:
        assert "_id" not in it
        assert "id" in it


def test_unknown_section_404():
    r = requests.get(f"{API}/nonexistent-section", timeout=15)
    assert r.status_code == 404


# ---------- Admin Auth ----------
def test_admin_login_wrong_password():
    r = requests.post(f"{API}/admin/login", json={"password": "wrong"}, timeout=15)
    assert r.status_code == 401


def test_admin_login_correct(admin_token):
    assert isinstance(admin_token, str) and len(admin_token) > 10


def test_admin_verify_with_token(admin_headers):
    r = requests.get(f"{API}/admin/verify", headers=admin_headers, timeout=15)
    assert r.status_code == 200
    assert r.json().get("ok") is True


def test_admin_verify_without_token():
    r = requests.get(f"{API}/admin/verify", timeout=15)
    assert r.status_code == 401


# ---------- Projects CRUD ----------
def test_project_create_requires_auth():
    r = requests.post(f"{API}/projects", json={"title": "Unauth Test"}, timeout=15)
    assert r.status_code == 401


def test_project_full_crud(admin_headers):
    payload = {"title": "TEST_AutoProj", "description": "auto test", "tech_stack": ["X", "Y"]}
    r = requests.post(f"{API}/projects", headers=admin_headers, json=payload, timeout=15)
    assert r.status_code == 200, r.text
    created = r.json()
    assert created["title"] == "TEST_AutoProj"
    assert created["tech_stack"] == ["X", "Y"]
    pid = created["id"]

    # GET verify persistence
    r = requests.get(f"{API}/projects", timeout=15)
    assert any(p["id"] == pid for p in r.json())

    # UPDATE
    r = requests.put(f"{API}/projects/{pid}", headers=admin_headers,
                     json={"title": "TEST_AutoProj_Updated"}, timeout=15)
    assert r.status_code == 200, r.text
    assert r.json()["title"] == "TEST_AutoProj_Updated"

    # GET verify update persisted
    r = requests.get(f"{API}/projects", timeout=15)
    found = [p for p in r.json() if p["id"] == pid][0]
    assert found["title"] == "TEST_AutoProj_Updated"

    # DELETE
    r = requests.delete(f"{API}/projects/{pid}", headers=admin_headers, timeout=15)
    assert r.status_code == 200
    assert r.json().get("deleted") is True

    # Verify removal
    r = requests.get(f"{API}/projects", timeout=15)
    assert not any(p["id"] == pid for p in r.json())


def test_update_nonexistent_returns_404(admin_headers):
    r = requests.put(f"{API}/projects/does-not-exist", headers=admin_headers,
                     json={"title": "X"}, timeout=15)
    assert r.status_code == 404


def test_delete_nonexistent_returns_404(admin_headers):
    r = requests.delete(f"{API}/projects/does-not-exist", headers=admin_headers, timeout=15)
    assert r.status_code == 404


# ---------- Profile update ----------
def test_profile_update(admin_headers):
    # get current
    cur = requests.get(f"{API}/profile", timeout=15).json()
    new_loc = "TEST_City"
    payload = {**cur, "location": new_loc}
    payload.pop("_id", None)
    r = requests.put(f"{API}/profile", headers=admin_headers, json=payload, timeout=15)
    assert r.status_code == 200, r.text
    assert r.json()["location"] == new_loc
    # GET to verify persistence
    r2 = requests.get(f"{API}/profile", timeout=15)
    assert r2.json()["location"] == new_loc
    # restore
    payload["location"] = cur.get("location", "")
    requests.put(f"{API}/profile", headers=admin_headers, json=payload, timeout=15)
