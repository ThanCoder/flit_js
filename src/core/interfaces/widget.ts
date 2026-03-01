export abstract class Widget {
  abstract build(): Widget | HTMLElement;

  // Child widget ကို သိမ်းထားဖို့ (Deep Dispose အတွက်)
  public lastBuild?: Widget;

  // Widget တိုင်းမှာ dispose လုပ်ပိုင်ခွင့်ရှိရမယ်
  public dispose(): void {
    // Basic widgets တွေမှာ ဘာမှလုပ်စရာမလိုပေမဲ့
    // Observer လိုမျိုးက ဒါကို Override လုပ်လိမ့်မယ်
    if (this.lastBuild) {
      this.lastBuild.dispose();
    }
  }

  assemble(): HTMLElement {
    const build = this.build();

    if (build instanceof Widget) {
      this.lastBuild = build;
      return build.assemble();
    }
    return build;
  }
}
