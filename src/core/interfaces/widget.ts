export abstract class Widget {
  abstract build(): Widget | HTMLElement;

  assemble(): HTMLElement {
    const build = this.build();

    if (build instanceof Widget) {
      return build.assemble();
    }
    return build;
  }
}
