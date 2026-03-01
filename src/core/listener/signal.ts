// core/signal.ts
export class Signal<T> {
  private _value: T;
  private subscribers: Set<() => void> = new Set();

  constructor(value: T) {
    this._value = value;
  }

  get value(): T {
    return this._value;
  }

  set value(newValue: T) {
    if (this._value !== newValue) {
      this._value = newValue;
      this.notify(); // တန်ဖိုးပြောင်းတာနဲ့ အကုန်လုံးကို အကြောင်းကြားမယ်
    }
  }

  // UI widget ကနေ ဒီ signal ကို နားထောင်ဖို့
  // Subscribe လုပ်တဲ့အခါ Unsubscribe function ကို တစ်ခါတည်း ပြန်ပေးမယ်
  subscribe(callback: () => void): () => void {
    this.subscribers.add(callback);
    // console.log("Subscribed. Total:", this.subscribers.size);

    return () => {
      this.subscribers.delete(callback);
      // console.log("Unsubscribe status:", isDeleted); // false ဖြစ်နေရင် ဖျက်လို့မရတာ
      // console.log("Remaining subscribers:", this.subscribers.size);
    };
  }

  private notify() {
    this.subscribers.forEach((callback) => callback());
  }
}

// သုံးရလွယ်အောင် helper function လေး လုပ်ထားမယ်
export const signal = <T>(initialValue: T) => new Signal(initialValue);
