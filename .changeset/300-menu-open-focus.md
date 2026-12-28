---
"@ariakit/components": patch
"@ariakit/react-components": patch
"@ariakit/react": patch
---

Fixed focus when a menu starts open. With `defaultOpen` or an initially true `open` on the menu store, focus now moves to the menu container so the arrow keys work immediately. Use `autoFocusOnShow={false}` on `Menu` to leave focus in place.

Closing a menu or hovercard with `unmountOnHide` no longer carries its focus request over to a later `store.show()`.
