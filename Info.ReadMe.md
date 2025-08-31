Full Merged Q&A List
React Native & Mobile Dev
What is the difference between React Native and ReactJS?
React Native is used for building mobile applications, whereas ReactJS is used for building web applications. React Native uses native components, while ReactJS uses HTML.

What is the difference between Expo and React Native CLI?
Expo is a managed workflow with prebuilt native modules, making setup faster but with some limitations. React Native CLI offers full control over native code but requires more setup.

What are native development features in React Native?
They refer to platform-specific APIs and components (e.g., camera, geolocation, push notifications) accessed via React Native’s core modules or through native bridging.

How would you handle different screen sizes in React Native?
Use Dimensions, PixelRatio, Flexbox, percentage-based widths, and libraries like react-native-responsive-screen.

What is the difference between ScrollView and FlatList?
ScrollView renders all its children at once, while FlatList lazily renders visible items, improving performance with large datasets.

What is the use of extraData in FlatList?
It forces FlatList to re-render when external state changes.

How do you optimize FlatList performance?
Use getItemLayout, removeClippedSubviews, maxToRenderPerBatch, and keyExtractor optimizations.

What is a SafeAreaView and when should you use it?
It ensures content stays within safe area boundaries, avoiding notches and rounded corners.

What is the difference between inline styling and StyleSheet in React Native?
Inline styling is declared directly in JSX, while StyleSheet creates a compiled object for better performance and reusability.

What is the role of the Metro bundler in React Native?
It compiles, bundles, and serves JavaScript code to the app during development.

How do you implement navigation in React Native?
Use libraries like react-navigation or react-native-navigation.

How do you handle stack navigation with custom transitions?
Use screenOptions and cardStyleInterpolator in React Navigation.

How do you handle authentication in React Native?
Use secure token storage (AsyncStorage, SecureStore, Keychain), state management (Redux, Context), and API-based authentication flows.

How do you handle background tasks in React Native?
Use libraries like react-native-background-fetch, Headless JS, or native platform services.

How do you handle deep linking in React Native?
Use React Navigation’s linking configuration or Linking.addEventListener to handle incoming URLs.

How would you implement push notifications in React Native?
Use Firebase Cloud Messaging, OneSignal, or native push services with proper permission handling.

How do you access device permissions in React Native?
Use the react-native-permissions library.

How do you implement haptic feedback in React Native?
Use libraries like react-native-haptic-feedback with HapticFeedback.trigger().

How do you lazy load images in React Native?
Use react-native-fast-image or custom logic with placeholder loading.

How do you dismiss the keyboard programmatically in React Native?
Call Keyboard.dismiss().

What is CodePush in React Native?
A Microsoft App Center service that lets you push JavaScript and asset updates without going through app store review.

What is App Center and how does it compare to Docker?
App Center is a CI/CD, crash reporting, and distribution tool for mobile apps, while Docker is for containerizing software environments.

How do you debug React Native apps?
Use Flipper, Chrome DevTools, React Developer Tools, or console.log.

What is Hermes and why use it?
A JavaScript engine optimized for React Native to reduce startup time and memory usage.

How do you improve app startup time in React Native?
Enable Hermes, reduce JS bundle size, lazy load components, and optimize assets.

How do you handle network connectivity in React Native?
Use the @react-native-community/netinfo library.

How do you handle orientation changes in React Native?
Use useWindowDimensions() or listen to Dimensions.addEventListener().

How do you make a View touchable?
Use onStartShouldSetResponder or wrap with Touchable components.

What is the difference between TouchableOpacity and TouchableHighlight?
TouchableOpacity fades the element’s opacity, TouchableHighlight shows an underlay color.

What is TouchableWithoutFeedback?
A pressable without any visual feedback.

How do you handle section headers in a list?
Use SectionList with renderSectionHeader.

JavaScript / Node.js Concepts
Explain the difference between var, let, and const.
var is function-scoped and hoisted. let and const are block-scoped. const cannot be reassigned.

Are let and const block-scoped, and var function-scoped?
Yes.

Do var and let behave the same, and const is different?
No, var and let have different scoping rules.

What are closures in JavaScript?
A closure is when an inner function retains access to variables from its outer function even after the outer function returns.

What is the difference between == and ===?
== compares with type coercion, === compares without coercion.

What is event delegation in JavaScript?
Attaching a single event listener to a parent element to handle events for its children.

What are promises in JavaScript?
An object representing the eventual completion or failure of an async operation.

What is async/await?
Syntactic sugar over promises to make async code look synchronous.

What is the difference between null and undefined?
undefined is unassigned, null is intentionally empty.

What is a higher-order function?
A function that takes another function as an argument or returns one.

What is the difference between shallow and deep copy?
Shallow copies only copy one level, deep copies clone all nested structures.

What is the difference between map, forEach, and reduce?
map returns a new array, forEach iterates without returning, reduce accumulates into a single value.

How do you read files asynchronously in Node.js?
Use fs.promises.readFile() or fs.readFile().

What is the event loop in Node.js?
A mechanism that handles asynchronous callbacks and operations.

How do you create a duplex stream in Node.js?
Use stream.Duplex.

How do you handle errors in Express middleware?
Pass the error to next().

React / Hooks
What are lifecycle methods in React Native functional components?
Use hooks: useEffect for mount/update/unmount, useLayoutEffect for synchronous effects.

What is the difference between useEffect and useLayoutEffect?
useEffect runs asynchronously after paint, useLayoutEffect runs synchronously before paint.

How do you handle component mounting in functional components?
Use useEffect with an empty dependency array.

How do you handle component cleanup in useEffect?
Return a cleanup function from useEffect.

What is the purpose of useCallback in React Native?
Memoizes functions to avoid unnecessary re-creations.

What is shouldComponentUpdate used for?
Prevents unnecessary re-renders in class components.