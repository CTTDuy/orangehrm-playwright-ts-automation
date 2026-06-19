"""OrangeHRM login page test suite.

Run:  pytest -v          (headless)
      pytest -v --headed (watch it)

Layered by risk: P0 smoke -> P1 validation/security -> P2 UX/a11y.
All behaviors were probed against the live app before these were written.
"""

import re
import pytest
from playwright.sync_api import Page, expect

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from pages.login_page import LoginPage, BASE_URL, DASHBOARD_PATH

VALID_USER = "Admin"
VALID_PASS = "admin123"


@pytest.fixture
def login(page: Page) -> LoginPage:
    return LoginPage(page).goto()


# ---------------------------------------------------------------- P0 smoke
class TestCriticalPath:
    def test_valid_login_redirects_to_dashboard(self, login):
        login.login(VALID_USER, VALID_PASS)
        login.expect_on_dashboard()

    def test_invalid_credentials_shows_error(self, login):
        login.login("WrongUser", "wrongpass")
        expect(login.auth_error).to_have_text("Invalid credentials")
        login.expect_on_login()


# ----------------------------------------------------------- P1 validation
class TestValidation:
    def test_empty_submit_flags_both_fields(self, login):
        login.submit.click()
        expect(login.field_errors).to_have_count(2)
        expect(login.field_errors).to_have_text(["Required", "Required"])

    @pytest.mark.parametrize("user,pwd", [
        ("Admin", ""),        # missing password
        ("", "admin123"),     # missing username
    ])
    def test_single_missing_field_flags_one_error(self, login, user, pwd):
        login.login(user, pwd)
        expect(login.field_errors).to_have_count(1)

    def test_password_is_masked(self, login):
        expect(login.password).to_have_attribute("type", "password")

    def test_username_is_case_insensitive(self, login):
        # Verified against live app: lowercase 'admin' DOES authenticate.
        # Username matching is case-insensitive; password is not (see below).
        login.login("admin", VALID_PASS)
        login.expect_on_dashboard()

    def test_password_is_case_sensitive(self, login):
        login.login(VALID_USER, "ADMIN123")
        expect(login.auth_error).to_have_text("Invalid credentials")

    def test_trailing_spaces_not_silently_trimmed_into_success(self, login):
        login.login("  Admin  ", VALID_PASS)
        login.expect_on_login()  # documents current behavior


# ------------------------------------------------------------- P1 security
class TestSecurity:
    def test_csrf_token_present(self, login):
        expect(login.csrf_token).to_have_count(1)
        token = login.csrf_token.input_value()
        assert token and len(token) > 10

    def test_csrf_token_rotates_per_session(self, browser):
        def token_for_fresh_session():
            ctx = browser.new_context()
            lp = LoginPage(ctx.new_page()).goto()
            t = lp.csrf_token.input_value()
            ctx.close()
            return t
        assert token_for_fresh_session() != token_for_fresh_session()

    @pytest.mark.parametrize("payload", [
        "' OR '1'='1",
        "admin'--",
        "Admin' OR 1=1#",
    ])
    def test_sql_injection_does_not_bypass_auth(self, login, payload):
        login.login(payload, payload)
        login.expect_on_login()
        expect(login.auth_error).to_have_text("Invalid credentials")

    def test_xss_payload_not_executed(self, page, login):
        dialogs = []
        page.on("dialog", lambda d: (dialogs.append(d.message), d.dismiss()))
        login.login("<script>alert('xss')</script>", "x")
        page.wait_for_timeout(500)
        assert dialogs == [], "XSS payload triggered a dialog"

    def test_password_not_leaked_to_url(self, login):
        login.login(VALID_USER, VALID_PASS)
        login.expect_on_dashboard()
        assert VALID_PASS not in login.page.url

    def test_dashboard_requires_auth(self, page):
        # Direct nav while logged out must bounce to login.
        page.goto(BASE_URL + DASHBOARD_PATH, wait_until="networkidle")
        expect(page).to_have_url(re.compile(r".*/auth/login"))


# ------------------------------------------------------------ P2 UX / a11y
class TestUX:
    def test_forgot_password_link_navigates(self, login):
        login.forgot_password.click()
        expect(login.page).to_have_url(re.compile(r".*/requestPasswordResetCode"))

    def test_keyboard_only_login(self, page, login):
        login.username.fill(VALID_USER)
        login.password.fill(VALID_PASS)
        page.keyboard.press("Enter")
        login.expect_on_dashboard()

    def test_renders_on_mobile_viewport(self, page, login):
        page.set_viewport_size({"width": 390, "height": 844})
        expect(login.username).to_be_visible()
        expect(login.submit).to_be_visible()
