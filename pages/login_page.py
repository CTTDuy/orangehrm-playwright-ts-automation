"""Page Object for the OrangeHRM login page.

Selectors verified against the live DOM on 2026-06-09. Keep all locator
knowledge here so test files stay readable and DOM changes touch one file.
"""

from playwright.sync_api import Page, expect

BASE_URL = "https://opensource-demo.orangehrmlive.com"
LOGIN_PATH = "/web/index.php/auth/login"
DASHBOARD_PATH = "/web/index.php/dashboard/index"


class LoginPage:
    def __init__(self, page: Page):
        self.page = page
        self.username = page.locator("input[name='username']")
        self.password = page.locator("input[name='password']")
        self.submit = page.locator("button[type='submit']")
        self.csrf_token = page.locator("input[name='_token']")
        self.field_errors = page.locator(".oxd-input-field-error-message")
        self.auth_error = page.locator(".oxd-alert-content-text")
        self.forgot_password = page.get_by_text("Forgot your password?")

    def goto(self):
        self.page.goto(BASE_URL + LOGIN_PATH, wait_until="domcontentloaded")
        # Web-first wait: don't touch the form until the SPA has rendered it.
        self.username.wait_for(state="visible")
        return self

    def login(self, username: str, password: str):
        # .fill() clears first; use it so each call is independent.
        self.username.fill(username)
        self.password.fill(password)
        self.submit.click()
        return self

    def expect_on_dashboard(self):
        expect(self.page).to_have_url(BASE_URL + DASHBOARD_PATH)
        expect(self.page.locator("h6")).to_have_text("Dashboard")

    def expect_on_login(self):
        expect(self.page).to_have_url(BASE_URL + LOGIN_PATH)
