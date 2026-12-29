// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { CaseCard } from "@/components/CaseCard";
import { CountUp } from "@/components/CountUp";
import { PersonalizedWelcome } from "@/components/PersonalizedWelcome";
import { ResultsTicker } from "@/components/ResultsTicker";
import { StackGrid } from "@/components/StackGrid";
import { StatValue } from "@/components/StatValue";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { CampaignTable } from "@/components/dashboard/CampaignTable";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { skillGroups } from "@/lib/site";
import { activity } from "@/lib/stats";
import { getAllWork } from "@/lib/work";

// jsdom has no layout, so the test says when an element scrolls on or off screen.
let scroll: (onScreen: boolean) => void;

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(cb: (e: { isIntersecting: boolean }[]) => void) {
        scroll = (isIntersecting) => cb([{ isIntersecting }]);
      }
      observe() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  localStorage.clear();
  window.history.replaceState(null, "", "/");
});

describe("numbers", () => {
  test("a visitor would read a wrong figure if a counter dropped its comma, sign or unit", () => {
    const { container } = render(<CountUp to={1800} prefix="~" suffix="+" />);
    expect(container.textContent).toBe("~1,800+");
  });

  test("a visitor would be left staring at 0 if a counter never finished counting", async () => {
    const { container } = render(<CountUp to={72} duration={0.5} />);
    act(() => scroll(false));
    act(() => scroll(true));
    await vi.waitFor(() => expect(container.textContent).not.toBe("72"));
    await vi.waitFor(() => expect(container.textContent).toBe("72"));
  });

  test("a visitor would read a garbled result if any case study figure changed on screen", async () => {
    for (const m of (await getAllWork()).flatMap((w) => w.metric)) {
      const { container, unmount } = render(<StatValue value={m.value} />);
      expect(container.textContent).toBe(m.value);
      unmount();
    }
  });

  test("a visitor would see two different results if the headline ticker drifted from the case studies", async () => {
    const { container } = render(<ResultsTicker />);
    const studies = await getAllWork();
    const amazon = studies.find((w) => w.slug === "nokkomo-amazon-ads")!;
    expect(container.textContent).toContain(`${amazon.metric[0]!.value} conversion`);
    expect(container.textContent).toContain("~60 hrs / week saved");
    // The repeated first line makes the loop seamless; screen readers must not hear it twice.
    expect(container.querySelectorAll('li:not([aria-hidden="true"])')).toHaveLength(6);
    expect(container.querySelectorAll("li")).toHaveLength(7);
  });

  test("a visitor would see an empty tile if a headline number had no value or wording", () => {
    const base = { id: "x", label: "Hours", value: 60 };
    const { container, rerender } = render(<KpiCard kpi={{ ...base, prefix: "~" }} />);
    expect(container.textContent).toContain("~60");
    rerender(<KpiCard kpi={{ ...base, display: "Six figures" }} />);
    expect(container.textContent).toContain("Six figures");
    expect(container.textContent).not.toContain("60");
  });
});

describe("ways into the work", () => {
  test("a visitor could not open a case study from its card", async () => {
    const [entry] = await getAllWork();
    render(<CaseCard entry={entry!} />);
    expect(screen.getByRole("link").getAttribute("href")).toBe(`/work/${entry!.slug}`);
    expect(screen.getByRole("heading").textContent).toBe(entry!.headline);
    for (const m of entry!.metric.slice(0, 3)) expect(screen.getByText(m.label)).toBeTruthy();
  });

  test("a visitor could not open a case study from the table on the home page", async () => {
    const entries = await getAllWork();
    render(<CampaignTable entries={entries} />);
    expect(screen.getAllByRole("row").filter((r) => r.tagName === "A").map((a) => a.getAttribute("href"))).toEqual(
      entries.map((e) => `/work/${e.slug}`),
    );
  });

  test("a visitor would lose the site if an outside link in the activity list opened over it", () => {
    render(<ActivityFeed />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(activity.filter((a) => a.href).length);
    for (const a of links) expect(a.getAttribute("target")).toBe("_blank");
  });

  test("a visitor would miss tools if a group or item dropped off the stack page", () => {
    const { container } = render(<StackGrid />);
    for (const group of skillGroups) {
      expect(screen.getByText(group.label)).toBeTruthy();
      for (const item of group.items) expect(container.textContent).toContain(item);
    }
  });
});

describe("welcome banner", () => {
  function visit(url: string, referrer = "") {
    window.history.replaceState(null, "", url);
    vi.spyOn(document, "referrer", "get").mockReturnValue(referrer);
    vi.useFakeTimers();
    render(<PersonalizedWelcome />);
    act(() => vi.advanceTimersByTime(1000));
  }

  test("a visitor who just typed the address would get a banner covering the top of the page", () => {
    visit("/");
    expect(screen.queryByRole("status")).toBeNull();
  });

  test("a visitor with a personal link would not be greeted by name", () => {
    visit("/?to=Sam");
    expect(screen.getByRole("status").textContent).toContain("Hi Sam");
  });

  test("a visitor who closed the banner would get it again on the next visit", () => {
    visit("/?utm_source=github");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss welcome message" }));
    cleanup();
    visit("/?utm_source=github");
    expect(screen.queryByRole("status")).toBeNull();
  });

  test("a visitor from LinkedIn would not be pointed to the work", () => {
    visit("/", "https://www.linkedin.com/");
    expect(screen.getByRole("status").textContent).toContain("From LinkedIn");
  });

  test("a visitor from dropbox.com would be told they came from X", () => {
    visit("/", "https://www.dropbox.com/");
    expect(screen.queryByRole("status")).toBeNull();
  });
});
