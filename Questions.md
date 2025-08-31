## 📋 React Native & JavaScript Test Summary
````
| #  | Question                                                                 | Correct Answer |
|----|--------------------------------------------------------------------------|----------------|
| 1  | Method to bridge native modules to JavaScript                            | `NativeModules` |
| 2  | Method used (Java/Kotlin) to bridge native modules                       | `@ReactMethod` |
| 3  | Choose from: ReactRender, ReactBridge, NativeModules                     | `NativeModules` |
| 4  | Use of `extraData` in FlatList                                           | Triggers re-render when external state changes |
| 5  | Optimize FlatList performance                                            | `getItemLayout`, `removeClippedSubviews`, `maxToRenderPerBatch` |
| 6  | Read files asynchronously in JavaScript                                  | `fs.promises.readFile()` or `fs.readFile()` |
| 7  | Implement haptic feedback                                                | `HapticFeedback.trigger()` |
| 8  | Access device permission                                                 | `react-native-permissions` library |
| 9  | Lazy load images                                                         | `react-native-fast-image` |
| 10 | Dismiss keyboard programmatically                                        | `Keyboard.dismiss()` |
| 11 | Handle navigation between scenes (React Navigation v6)                   | `navigation.navigate('ScreenName')` |
| 12 | Output of `console.log(typeof null)`                                     | `"object"` |
| 13 | What is the event loop in Node.js                                        | Handles async tasks using a loop mechanism |
| 14 | Handle orientation changes                                               | `useWindowDimensions()` / `Dimensions.addEventListener()` |
| 15 | Handle deep linking                                                      | `Linking.addEventListener` |
| 16 | Are `let` & `const` block scoped, `var` function scoped?                 | ✅ Yes |
| 17 | Do `var` and `let` behave the same and `const` is different?             | ❌ False |
| 18 | Handle HTTP request in React Native                                      | `fetch()` |
| 19 | Create duplex stream in Node.js                                          | `stream.Duplex` |
| 20 | Handle component cleanup in `useEffect`                                  | Return cleanup function from `useEffect` |
| 21 | Handle errors in Express.js middleware                                   | Passing error to `next()` |
| 22 | Prop to make `View` touchable                                            | `onStartShouldSetResponder` |
| 23 | Pressable with no style changes                                          | `TouchableWithoutFeedback` |
| 24 | Handle component mounting in functional components                       | `useEffect` with empty array |
| 25 | Handle network connectivity                                              | `NetInfo` library |
| 26 | Hook to handle Android back button                                       | `BackHandler` or `useBackHandler` |
| 27 | Use of `shouldComponentUpdate`                                           | Prevent unnecessary re-renders in class components |
| 28 | Implement section headers in a list                                      | Use `SectionList` with `renderSectionHeader` |
| 29 | Difference: `TouchableOpacity` vs `TouchableHighlight`                   | Opacity fade vs underlay color |
| 30 | Stack navigation with custom transitions                                 | Use `screenOptions` + `cardStyleInterpolator` |
| 31 | Prop to handle text selection in `TextInput`                             | `selection` |
| 32 | Event prop for text selection change                                     | `onSelectionChange` | ````

react native components with specific behaviors and hooks & state management
useState, useEffect, useContext, useReducer, useMemo, 
**useEffect** takes **function to be ran** **optional cleanup function** function that cleans up useEffect on each state update sine each state update triggers rerender and therefore a new useeffect call and **dependency array** empty unless using local storage or props for the api call or whatever operation, an AbortController class is typically used to create a cleanup function in api calls

**useReducer** typially for more nested state management but can be avoided when using redux or not mannaging complexe state in a single component



ScolableView, touchable opacity,  
native development features, different screen size libraries
expo vs react native cli
appcenter rather than docker
how do we handle authentication 
how do we handle backround tasks
deep linking
push notifications

momo api and native location api
how to troubleshoot effectively {**press m in the console**}
stuff about native code
ui design that matches users needs best
pushing to production
git
databases
some node js facts that might affect how we write react native code
coding leetcode


I would also like to know the main operations on the table currently so I can get more actively to it, since I have 20 days leave per year and I would like to take this one around december ideally.


# React Native Production Readiness Checklist

| Category                             | Item                                                                                   | Status |
|--------------------------------------|----------------------------------------------------------------------------------------|--------|
| **Performance & Bundle Optimization** | Enable Hermes engine in production and test with Hermes in dev                        | [ ]    |
|                                      | Test app performance on release builds (APK/IPA) instead of debug                     | [ ]    |
|                                      | Optimize bundle size with `react-native bundle` and inspect size                      | [ ]    |
|                                      | Remove unused assets/images from production build                                     | [ ]    |
|                                      | Ensure minification doesn’t break variable/function name-dependent code               | [ ]    |
| **Error Handling**                   | Implement global error boundaries for UI crashes                                      | [ ]    |
|                                      | Set up crash reporting (Sentry, Bugsnag, Crashlytics)                                 | [ ]    |
|                                      | Avoid relying on `console.log` for critical production logic                          | [ ]    |
| **Native Modules & Platform Differences** | Verify all linked native modules work in production                                  | [ ]    |
|                                      | Test platform-specific code paths (iOS vs Android) in release mode                    | [ ]    |
|                                      | Correctly handle permission requests and checks in production                         | [ ]    |
| **Build & Deployment**               | Configure environment variables securely (`react-native-config`)                      | [ ]    |
|                                      | Configure release signing for Android and iOS                                         | [ ]    |
|                                      | Test OTA updates (CodePush) for JS-only changes                                       | [ ]    |
| **Networking**                       | Use production API URLs and HTTPS with valid certificates                             | [ ]    |
|                                      | Implement API request timeouts and retry strategies                                   | [ ]    |
|                                      | Handle offline mode with caching (AsyncStorage, SQLite, etc.)                         | [ ]    |
| **UI & Device Constraints**          | Test on multiple device sizes and densities                                           | [ ]    |
|                                      | Verify UI behavior with accessibility font scaling                                    | [ ]    |
|                                      | Ensure safe area handling for notches and cutouts                                     | [ ]    |
|                                      | Use performant animations (`react-native-reanimated`)                                 | [ ]    |
| **Security & Privacy**               | Avoid storing secrets in JS bundle                                                    | [ ]    |
|                                      | Store sensitive data securely (Keychain/Keystore)                                     | [ ]    |
|                                      | Comply with clipboard and privacy rules                                               | [ ]    |
| **Observability & Analytics**        | Implement structured, toggleable production logging                                   | [ ]    |
|                                      | Integrate analytics (Firebase, Amplitude, etc.)                                       | [ ]    |
|                                      | Implement remote feature flags for safe rollouts                                      | [ ]    |


````
native development features, different screen size libraries
expo vs react native cli
appcenter rather than docker
how do we handle authentication 
how do we handle backround tasks
deep linking
push notifications `````


````React Native Interview Questions (20)


What is the difference between React Native and ReactJS?
React Native is used for building mobile applications, whereas ReactJS is used for building web applications. React Native uses native components, while ReactJS uses HTML.

How does the React Native bridge work?
The bridge allows JavaScript code to communicate with native modules. It serializes messages and passes them between JS and native threads asynchronously.

What is the role of Metro bundler in React Native?
Metro is the JavaScript bundler for React Native that compiles and bundles the JavaScript code for the app.

How do you optimize the performance of a React Native app?
Use FlatList for large lists, avoid anonymous functions in render, enable Hermes, use useMemo and useCallback, and offload heavy tasks to native modules.

What is Hermes, and why would you use it?
Hermes is a JavaScript engine optimized for React Native to improve app startup time and memory usage.

Explain the difference between ScrollView and FlatList.
ScrollView renders all its child components at once, while FlatList lazily renders items for better performance with large datasets.

How would you handle different screen sizes in React Native?
Use Dimensions, PixelRatio, Flexbox, and libraries like react-native-responsive-screen.

What is the difference between controlled and uncontrolled components in React Native?
Controlled components have their state managed by React, while uncontrolled components store their state internally.

How do you implement navigation in React Native?
Using libraries like React Navigation or React Native Navigation.

What is a SafeAreaView, and when should you use it?
It is a component that renders content within the safe area boundaries of a device, used especially for devices with notches.

Explain the difference between synchronous and asynchronous storage in React Native.
Synchronous storage blocks the thread until completion, while asynchronous storage (like AsyncStorage) does not block the thread.

How do you debug React Native apps?
Using Flipper, React Developer Tools, console.log, or Chrome debugger.

What is code push in React Native?
A way to push updates to your app’s JavaScript bundle without going through the app store review process.

Explain the lifecycle methods in React Native functional components.
Lifecycle behavior is managed via hooks: useEffect for mount/update/unmount, useLayoutEffect for synchronous DOM mutations.

What’s the difference between useEffect and useLayoutEffect?
useEffect runs asynchronously after paint, while useLayoutEffect runs synchronously before paint.

How do you handle deep linking in React Native?
Using libraries like React Navigation’s linking configuration or native code to capture incoming URLs.

How would you implement push notifications in React Native?
Using Firebase Cloud Messaging or services like OneSignal, combined with native configurations.

What’s the difference between inline styling and StyleSheet in React Native?
Inline styling is defined directly in JSX, while StyleSheet creates a stylesheet object for better performance and reusability.

How do you improve app startup time in React Native?
Enable Hermes, use smaller image sizes, lazy load components, and reduce JS bundle size.

What is the purpose of the useCallback hook in React Native?
It memoizes functions to prevent unnecessary re-creations, improving performance.

JavaScript Interview Questions (10)
Explain the difference between var, let, and const.
var has function scope and is hoisted, let and const have block scope. const cannot be reassigned.

What are closures in JavaScript?
A closure is when an inner function has access to variables from its outer function, even after the outer function has returned.

Explain the difference between == and ===.
== compares values with type coercion, while === compares values without type coercion.

What is event delegation in JavaScript?
A technique where a parent element listens for events on its children via event bubbling.

What are promises in JavaScript?
Promises represent the eventual completion or failure of an asynchronous operation.

Explain async/await in JavaScript.
Async/await is syntactic sugar over promises, allowing asynchronous code to be written in a synchronous style.

What is the difference between null and undefined?
undefined means a variable has been declared but not assigned, null means explicitly set to no value.

What is a higher-order function?
A function that takes another function as an argument or returns a function.

What is the difference between shallow and deep copy in JavaScript?
Shallow copy only copies one level deep, while deep copy recursively copies all nested objects.

What is the difference between map, forEach, and reduce?
map returns a new array, forEach executes a function for each element without returning, reduce accumulates values into a single result. ````


