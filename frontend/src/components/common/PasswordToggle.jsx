// frontend/src/components/common/PasswordToggle.jsx
// Show / hide button that sits inside a password field (.auth-input-wrap).
//
// Two details make it reliable on phones:
// - The button covers the field's whole right padding (40×40, see .auth-pw-toggle in
//   auth.css), so a slightly off-centre tap still hits it instead of the input.
// - onMouseDown is cancelled so focus (and the on-screen keyboard) stays in the field.
//   Otherwise tapping the eye blurs the input, the keyboard closes, the page shifts
//   mid-tap, and the click can land on something else.
export default function PasswordToggle({ shown, onToggle, controls }) {
  return (
    <button
      type="button"
      className="auth-pw-toggle"
      aria-label={shown ? 'Hide password' : 'Show password'}
      aria-pressed={shown}
      aria-controls={controls}
      onMouseDown={(e) => e.preventDefault()}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); onToggle(); }}
    >
      <span className="material-symbols-outlined" aria-hidden="true">
        {shown ? 'visibility_off' : 'visibility'}
      </span>
    </button>
  );
}
