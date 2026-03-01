import { Observer } from "../interfaces/observer";
import { signal } from "../interfaces/signal";
import { Widget } from "../interfaces/widget";

export interface FlitAsyncBuilderProps<T> {
  fetcher: () => Promise<T>;
  // builder မှာ လက်ရှိ state အလိုက် widget return ပြန်ခိုင်းမယ်
  builder: (state: { data: T | null; loading: boolean; error: any }) => Widget;
}

export class FlitAsyncBuilder<T> extends Widget {
  private data = signal<T | null>(null);
  private loading = signal(true);
  private error = signal<any>(null);

  constructor(private props: FlitAsyncBuilderProps<T>) {
    super();
    setTimeout(() => this.initState(), 2000);
    // this.initState();
  }

  // initState မှာ API စခေါ်မယ်
  private async initState() {
    try {
      const result = await this.props.fetcher();
      this.data.value = result;
    } catch (err) {
      this.error.value = err;
    } finally {
      this.loading.value = false;
    }
  }

  build(): HTMLElement {
    // Observer ကို သုံးပြီး state ပြောင်းတိုင်း builder ကို ပြန်ခေါ်မယ်
    const observer = new Observer([this.data, this.loading, this.error], () => {
      return this.props.builder({
        data: this.data.value,
        loading: this.loading.value,
        error: this.error.value,
      });
    });

    return observer.assemble();
  }
}

export const flitAsyncBuilder = <T>(
  props: FlitAsyncBuilderProps<T>,
): FlitAsyncBuilder<T> => {
  return new FlitAsyncBuilder<T>(props);
};
