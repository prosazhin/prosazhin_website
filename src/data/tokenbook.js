export const INSTALL_COMMAND = 'npm install tokenbook next react@19 react-dom@19';

// Фрагменты экспорта Tokenbook для ui.button.bg и ui.button.text.
export const outputs = [
  {
    title: 'CSS',
    file: 'tokens.css',
    code: `:root {
  --ui-button-bg: #2563eb;
  --ui-button-text: #ffffff;
}

[data-theme="dark"] {
  --ui-button-bg: #60a5fa;
  --ui-button-text: #0f172a;
}`,
  },
  {
    title: 'Tailwind 4',
    file: 'theme.css',
    code: `@theme inline {
  --color-button-bg: var(--ui-button-bg);
  --color-button-text: var(--ui-button-text);
}`,
  },
  {
    title: 'SCSS',
    file: '_tokens.scss',
    code: `$ui-button-bg: var(--ui-button-bg);
$ui-button-text: var(--ui-button-text);`,
  },
  {
    title: 'Less',
    file: 'tokens.less',
    code: `@ui-button-bg: var(--ui-button-bg);
@ui-button-text: var(--ui-button-text);`,
  },
  {
    title: 'SwiftUI',
    file: 'Tokens.swift',
    code: `public enum Tokens {
  public enum Colors {
    public static let uiButtonBg = Color(red: 0.145, green: 0.388, blue: 0.922, opacity: 1)
    public static let uiButtonText = Color(red: 1, green: 1, blue: 1, opacity: 1)
    public enum Dark {
      public static let uiButtonBg = Color(red: 0.376, green: 0.647, blue: 0.98, opacity: 1)
      public static let uiButtonText = Color(red: 0.059, green: 0.09, blue: 0.165, opacity: 1)
    }
  }
}`,
  },
  {
    title: 'Android',
    file: 'tokens.xml',
    code: `<resources>
  <color name="ui_button_bg">#FF2563EB</color>
  <color name="ui_button_text">#FFFFFFFF</color>
  <color name="ui_button_bg_dark">#FF60A5FA</color>
  <color name="ui_button_text_dark">#FF0F172A</color>
</resources>`,
  },
];
