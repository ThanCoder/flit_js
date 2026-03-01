import { Observer } from "./observer";
import { Widget } from "./widget";

export abstract class StatefulWidget extends Widget {
  constructor() {
    super();
    this.initState();
  }

  // Widget စတင်ချိန်မှာ လုပ်ဆောင်ချက်များ (ဥပမာ- API call, Timer စတင်ခြင်း)
  protected initState(): void {}

  // Widget ဖျက်သိမ်းချိန်မှာ လုပ်ဆောင်ချက်များ (ဥပမာ- Listener ဖြုတ်ခြင်း, Timer ပိတ်ခြင်း)
  public dispose(): void {}

  // အမြဲတမ်း UI ပြန်ဆွဲဖို့ builder တစ်ခု လိုအပ်မယ်
  abstract render(): Widget;

  build(): HTMLElement {
    // Observer နဲ့ ပတ်ပေးထားခြင်းဖြင့် class ထဲက signal တွေ ပြောင်းတာနဲ့ render() ကို ပြန်ခေါ်ပေးမယ်
    // ဒီနေရာမှာ signals တွေကို automatic ရှာတဲ့ logic ထည့်လို့ရသလို၊
    // Manual ပေးရင်လည်း ရပါတယ် (အောက်က ဥပမာမှာ ကြည့်ပါ)
    return new Observer([], () => this.render()).assemble();
  }
}
