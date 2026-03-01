# Flit Js

### FlitAsyncBuilder

```typescript
flitAsyncBuilder<string>({
    fetcher: () =>
        fetch("https://jsonplaceholder.typicode.com/posts").then((res) =>
        res.json(),
        ),
    builder(state) {
        if (state.loading) return TextFn("Loading...");
        if (state.error) return TextFn("Error");
        console.log(state.data);

        return TextFn(`Loaded Data`);
    },
    }),
```

### Observer

```typescript
const isLoading = signal(false);

observer([isLoading], () => {
    if (isLoading.value) {
        return ButtonFn({
        label: "Loading...",
        onPressed() {
            isLoading.value = false;
        },
        });
    } else {
        return ButtonFn({
        label: "Loaded",
        onPressed() {
            isLoading.value = true;
        },
        });
    }
```

###

```typescript

```

### Signal

```typescript
const name = signal("default");
    TextFn(name),

new TextField({
    controller: nameC,
    placeholder: "i am placeholder",
    onChanged: (val) => {
        console.log("Current typing:", val);
        name.value = val;
    },
    onSubmitted: (val) => {
        alert("Submitted: " + val);
    },
}),
```
