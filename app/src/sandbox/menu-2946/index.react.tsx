import * as Ariakit from "@ariakit/react";
import { useState } from "react";

type Mode = "default" | "modal" | "opt-out" | "controlled";

function Actions({ mode }: { mode: Mode }) {
  const [open, setOpen] = useState(true);
  const menu = Ariakit.useMenuStore(
    mode === "controlled" ? { open, setOpen } : { defaultOpen: true },
  );
  return (
    <>
      <button type="button" onClick={menu.show}>
        Show actions
      </button>
      <Ariakit.Menu
        store={menu}
        aria-label="Actions"
        modal={mode === "modal"}
        autoFocusOnShow={mode === "opt-out" ? false : undefined}
        autoFocusOnHide={false}
        unmountOnHide={mode === "controlled"}
      >
        <Ariakit.MenuItem>Rename</Ariakit.MenuItem>
        <Ariakit.MenuItem>Duplicate</Ariakit.MenuItem>
      </Ariakit.Menu>
    </>
  );
}

export default function Example() {
  const [mode, setMode] = useState<Mode>("default");
  return (
    <>
      <button type="button" onClick={() => setMode("controlled")}>
        Add row
      </button>
      <button type="button" onClick={() => setMode("modal")}>
        Add with modal
      </button>
      <button type="button" onClick={() => setMode("opt-out")}>
        Add without focusing
      </button>
      <Actions key={mode} mode={mode} />
    </>
  );
}
