from playwright.sync_api import Page, expect, sync_playwright
import time

def verify_daurix_upgrade(page: Page):
    # Verify Homepage
    print("Verifying Homepage...")
    page.goto("http://localhost:3000")
    expect(page).to_have_title(re.compile("Daurix Solutions"))

    # Check for Process section
    expect(page.get_by_text("High-Velocity Execution")).to_be_visible()
    # Check for Ecosystem section
    expect(page.get_by_text("Built on a World-Class Stack")).to_be_visible()

    page.screenshot(path="verification/homepage.png", full_page=True)

    # Verify Strategic Planner
    print("Verifying Strategic Planner...")
    page.goto("http://localhost:3000/plan")
    expect(page.get_by_text("Strategic Project Planner")).to_be_visible()

    # Interact with planner
    page.get_by_role("button", name="SaaS Platform").click()
    page.get_by_role("button", name="Next Step").click()

    page.get_by_role("button", name="AI & LLM Integration").click()
    page.get_by_role("button", name="Next Step").click()

    page.get_by_role("button", name="MVP (V1)").click()
    page.get_by_role("button", name="Calculate Investment").click()

    expect(page.get_by_text("Your Project Roadmap")).to_be_visible()
    page.screenshot(path="verification/planner_result.png")

    # Verify Portfolio Deep-dive
    print("Verifying Portfolio Deep-dive...")
    page.goto("http://localhost:3000/portfolio/byon-site")
    expect(page.get_by_text("The Challenge")).to_be_visible()
    expect(page.get_by_text("Technical Architecture")).to_be_visible()
    expect(page.get_by_text("The Impact")).to_be_visible()
    page.screenshot(path="verification/case_study.png", full_page=True)

    # Verify Services Lead Magnet
    print("Verifying Services Lead Magnet...")
    page.goto("http://localhost:3000/services")
    expect(page.get_by_text("SaaS MVP Launchpad")).to_be_visible()
    page.screenshot(path="verification/services.png", full_page=True)

    # Verify AI Advisor
    print("Verifying AI Advisor...")
    page.goto("http://localhost:3000")
    # Open floating advisor
    page.get_by_role("button", name="Ask AI Advisor").click()
    expect(page.get_by_text("Technical Advisor")).to_be_visible()

    # Type greeting
    page.get_by_placeholder("Describe your vision").fill("hello")
    page.get_by_role("button").filter(has=page.locator("svg.lucide-send")).click()

    # Wait for analysis
    time.sleep(3)
    expect(page.get_by_text("Hello! I'm your Daurix Technical Advisor")).to_be_visible()
    page.screenshot(path="verification/advisor.png")

import re

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            verify_daurix_upgrade(page)
        finally:
            browser.close()
