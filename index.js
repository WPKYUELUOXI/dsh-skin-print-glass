/**
 * Host side of the skin bundle.
 *
 * The whole feature is a browser-side token override, so this row only has to
 * exist: it makes the bundle installable and gives the Client runtime a parent
 * entry to attach to. Nothing is registered here — no session data, no tools,
 * no host services.
 */
export function apply() {}
