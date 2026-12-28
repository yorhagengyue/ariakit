import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { flushFrames } from "#app/test-utils/browser.ts";

const menu = page.getByRole("menu", { name: "Actions" });

async function checkNavigation() {
  const first = page.getByRole("menuitem", { name: "Rename" });
  await expect.element(menu).toHaveFocus();
  await expect.element(first).not.toHaveAttribute("data-active-item");
  await userEvent.keyboard("{ArrowDown}");
  await expect.element(first).toHaveFocus();
}

async function activate(name: string) {
  page.getByRole("button", { name, exact: true }).element().focus();
  await userEvent.keyboard("{Enter}");
}

// https://github.com/ariakit/ariakit/issues/2946
test("focuses the container when the menu starts open", checkNavigation);

test("focuses a modal menu's container when it mounts open", async () => {
  await activate("Add with modal");
  await checkNavigation();
});

test("honors autoFocusOnShow={false} on the initial open", async () => {
  await activate("Add without focusing");
  await expect.element(menu).toBeVisible();
  await flushFrames();
  await expect
    .element(page.getByRole("button", { name: "Add without focusing" }))
    .toHaveFocus();
});

test("show() leaves focus on the trigger after the menu unmounts on hide", async () => {
  await activate("Add row");
  await checkNavigation();
  await userEvent.keyboard("{Escape}");
  await expect.element(menu).not.toBeInTheDocument();
  await activate("Show actions");
  await expect.element(menu).toBeVisible();
  await flushFrames();
  await expect
    .element(page.getByRole("button", { name: "Show actions" }))
    .toHaveFocus();
});
