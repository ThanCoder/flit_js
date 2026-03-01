import { Observer } from "../listener/observer";
import { Widget } from "./widget";

export abstract class StatefulWidget extends Widget {
  constructor() {
    super();
    this.initState();
  }

  // build() ထဲမှာ ဆောက်မယ့် Observer ကို မှတ်ထားဖို့
  private internalObserver?: Observer;

  // Widget စတင်ချိန်မှာ လုပ်ဆောင်ချက်များ (ဥပမာ- API call, Timer စတင်ခြင်း)
  protected initState(): void {}

  // Widget ဖျက်သိမ်းချိန်မှာ လုပ်ဆောင်ချက်များ (ဥပမာ- Listener ဖြုတ်ခြင်း, Timer ပိတ်ခြင်း)
  public dispose(): void {
    console.log(`${this.constructor.name} is disposing...`);

    // ၁။ ကိုယ်တိုင် ဆောက်ထားတဲ့ Observer ကို သေချာ ပြန်သတ်မယ်
    if (this.internalObserver) {
      this.internalObserver.dispose();
    }

    // ၂။ တခြား manual လုပ်စရာရှိတာတွေ လုပ်မယ် (ဥပမာ- themeCleanup)
    this.onDispose();
  }

  // Subclass တွေမှာ manual cleanup လုပ်ချင်ရင် သုံးဖို့ (Optional)
  protected onDispose(): void {}

  // အမြဲတမ်း UI ပြန်ဆွဲဖို့ builder တစ်ခု လိုအပ်မယ်
  abstract render(): Widget;

  build(): Widget | HTMLElement {
    this.internalObserver = new Observer([], () => this.render());
    return this.internalObserver;
  }
}
