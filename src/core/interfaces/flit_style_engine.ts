export interface FlitStyle extends Partial<CSSStyleDeclaration> {
  ":hover"?: Partial<CSSStyleDeclaration>;
  ":active"?: Partial<CSSStyleDeclaration>;
  ":focus"?: Partial<CSSStyleDeclaration>;
  // Media Query အတွက် index signature ထည့်ပေးမယ်
  [key: string]: any;
}

// core/style_engine.ts
export class StyleEngine {
  private static sheet?: CSSStyleSheet;

  static generateClass(styles: FlitStyle): string {
    if (!this.sheet) {
      const styleTag = document.createElement("style");
      document.head.appendChild(styleTag);
      this.sheet = styleTag.sheet as CSSStyleSheet;
    }

    const className = `flit-${Math.random().toString(36).substring(2, 9)}`;
    let baseStyles = "";

    for (const [key, value] of Object.entries(styles)) {
      if (typeof value === "object") {
        // ၁။ Pseudo Classes (:hover, :active)
        if (key.startsWith(":")) {
          this.insertPseudoRule(className, key, value);
        }
        // ၂။ Media Queries (@media)
        else if (key.startsWith("@media")) {
          this.insertMediaRule(className, key, value);
        }
      } else {
        // ၃။ Regular Styles
        const kebabProp = key
          .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
          .toLowerCase();
        baseStyles += `${kebabProp}: ${value}; `;
      }
    }

    this.sheet.insertRule(
      `.${className} { ${baseStyles} }`,
      this.sheet.cssRules.length,
    );
    return className;
  }

  private static insertPseudoRule(
    className: string,
    pseudo: string,
    styles: any,
  ) {
    let styleStr = "";
    for (const [prop, val] of Object.entries(styles)) {
      const kebab = prop.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
      styleStr += `${kebab}: ${val} !important; `;
    }
    this.sheet!.insertRule(
      `.${className}${pseudo} { ${styleStr} }`,
      this.sheet!.cssRules.length,
    );
  }

  private static insertMediaRule(
    className: string,
    query: string,
    styles: any,
  ) {
    let styleStr = "";
    for (const [prop, val] of Object.entries(styles)) {
      const kebab = prop.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
      styleStr += `${kebab}: ${val} !important; `;
    }
    // @media (max-width: 600px) { .flit-xyz { color: red; } }
    this.sheet!.insertRule(
      `${query} { .${className} { ${styleStr} } }`,
      this.sheet!.cssRules.length,
    );
  }
}
