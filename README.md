# UserAvailabilityChecker

# Reactive Forms: 
We use FormControl directly (template-driven approach is possible, but reactive is better for logic handling).

# Debounce: 
debounceTime(400) ensures we don't fire an API call for every keystroke. It waits 400ms after the user stops typing.

# SwitchMap: 
This is crucial. If the user types "adm", waits, then types "in" (making "admin"), the previous check for "adm" is canceled. This prevents race conditions where an old result might overwrite a newer one.

# Signals (toSignal):
 Instead of subscribing manually or using the async pipe, we convert the RxJS stream into a Signal. This makes the component state reactive to the template without explicit subscriptions in the component class.

# Mock Backend:
 The UserService simulates latency, allowing you to see the "Checking..." state clearly.
