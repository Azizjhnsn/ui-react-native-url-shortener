# State Props
State usually handled by variables to store current component data/state while 
Props are used to pass data from components usually used to modify state
# CDD
Creating the smaller components and moving forward to bigger ones till pages
great for testing
# Higher order components
Like higher order function that takes another function(component) as parameters and cannot used on a render method
# Clean Code and common issues
| Area              | Best Practice                                                                 |
|-------------------|-------------------------------------------------------------------------------|
| State             | Use Redux, Context API, or Zustand for global state                           |
| Lists             | Use FlatList for long lists, avoid ScrollView unless necessary                |
| Performance       | Memoize components, use `useCallback` and Hermes engine                       |
| UI Layout         | Use Flexbox, responsive units, and test on various screen sizes               |
| Forms             | Use `react-hook-form` or `formik` for scalable and validatable forms          |
| Navigation        | Prefer `@react-navigation`, clean up listeners in `useEffect`                 |
| API               | Use `axios` or `fetch`, wrap in `try...catch`, consider using `react-query`   |
| Keyboard Handling | Wrap screens with `KeyboardAvoidingView`                                      |
| Accessibility     | Always consider `accessibilityLabel`, `accessible`, `accessibilityRole`       |
| Testing           | Use unit tests with `jest` and `@testing-library/react-native`                |


# Jest methods
**Unit tests**
**Integration tests**
**End to end tests

| Library                       | Key Role                             | Examples of Methods                   |
|-------------------------------|--------------------------------------|---------------------------------------|
| Jest                          | Test runner, assertions, mocking     | `test`, `expect`, `jest.fn`           |
| @testing-library/react-native | Render & interact with components    | `render`, `getByText`, `fireEvent`    |


# Redux 
It's just like using react createContext in a more controlled way,
**Case of creating a user store to store and update user settings and personal info**
~~ Methods 
| Concept             | Used In / Purpose                                        |
|---------------------|----------------------------------------------------------|
| `createSlice()`     | Defines a slice of the store (e.g., `userSlice.js`)      |
| `configureStore()`  | Creates the Redux store (e.g., `store.js`)               |
| `Provider`          | Wraps app to give access to Redux store (e.g., `App.js`) |
| `useSelector()`     | Reads data from the store                                |
| `useDispatch()`     | Dispatches(update) actions to the store                  |
| `updateProfile()`   | Action to update user name/email (manually written)      |
| `toggleDarkMode()`  | Action to toggle settings (manually written)             |


# R-N components
| Component           | Description                                              |
|---------------------|----------------------------------------------------------|
| `View`              | Container for layout (like `<div>` in HTML)              |
| `Text`              | Displays text (like `<p>` or `<h1>` in HTML)             |
| `Image`             | Displays images from local or remote sources             |
| `ScrollView`        | Scrollable container for small/medium content            |
| `FlatList`          | Efficient list for large datasets (virtualized)          |
| `TouchableOpacity`  | Tappable element with fade feedback                      |
| `Pressable`         | Customizable press/tap handler (modern alternative)      |
| `TextInput`         | Input field for user text entry                          |



# R-N styles
**Positioning and grid system**
Absolute / Relative positioning = 
Position is static by nature, in case of Relative, the component is position based on it normal position on the components tree.
Absolute, first looks for the parents that have explicit positioning too be it relative or absolute then positions the element relatively to those.
parent: {
  position: 'relative', // makes it the reference point
},
child: {
  position: 'absolute',
  top: 0,
  left: 0,
}

**Styles are written either:**
~~inline:
    <View style={{ backgroundColor: 'blue', padding: 10 }}>
        <Text>Hello</Text>
    </View>

~~In a separate file: 
styles.js
import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' }
});

// MyScreen.js
import styles from './styles';
<View style={styles.container}></View>

~~Embedded:
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center"
  }
});

** Sharing of styles is handled via StyleSheet.create() classes object properties, where an object containing specific styles will be used on components or on styles that will be passed to components we want to share the same colors or sizes...
// theme.js
export const theme = {
  colors: {
    primary: '#6200EE',
    secondary: '#03DAC6',
    background: '#FFFFFF',
    text: '#000000'
  },
  spacing: {
    small: 8,
    medium: 16,
    large: 24
  }
};

//style.js
import { theme } from '../theme';

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.medium
  },
  text: {
    color: theme.colors.text
  }
});

//component
<View style={styles.button}>
  <Text style={styles.text}>Click me</Text>
</View>

***NB: we can also pass themes via context.***

# R-N Event handlers
Events in React Native work more like React for the web than plain JS —
you attach event handlers as props to components instead of using addEventListener.

<TouchableOpacity onPress={() => alert('Pressed!')}>
  <Text>Click me</Text>
</TouchableOpacity>

**Common event props**

| Prop              | Description                                                             |
|-------------------|-------------------------------------------------------------------------|
| `onPress`         | Handles tap/click events on touchable elements                          |
| `onChangeText`    | Captures text changes in a `TextInput`                                  |
| `onScroll`        | Fires when content is scrolled (`ScrollView`, `FlatList`)               |
| `onEndReached`    | Triggers when the end of a list is reached (`FlatList`)                 |
| `onSubmitEditing` | Fires when "Enter"/"Submit" is pressed in a `TextInput`                 |
| `onLongPress`     | Detects press-and-hold gestures                                         |
| `onLayout`        | Fires when a component’s size or position changes                       |
| `onRefresh`       | Handles pull-to-refresh actions in lists/scrollable views               |
| `onFocus`         | Fires when a `TextInput` gains focus                                    |
| `onBlur`          | Fires when a `TextInput` loses focus                                    |

# Props
In react js, props are variables we pass to a component and instance in a base/child component, scrolable prop can be part of it props and if the prop value is true in the base/child component, we style the component to scroll and if it is false we style the component to be static then in the consume/child component we call the child/base component and we pass it the scrolable prop with a changing value of true or false based on some logic in that component so the true or false is passed to the child/base to change the component behavior.

# Context
**createContext hook**
variable ContextVar to hold the context
provider function that returns ContextVar
provider wrap up components
useContext(ContextVar) is given to a variable to use context data

Hooks = createContext and useContext,
Variable = ContextVar and data
Functions = ContextProvider

**Typical flow for a user context**,
We import createContext hook and set it to a UserContext variable,
We create a UserProvider function that takes a children prop and returns UserContext as a component with a value prop and children
"children prop is used for components that are called with open and close tags like contextProviders that wrap other components":

import React, { createContext, useState, useEffect } from "react";

// 1. Create context
export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);

  // 2. Fetch user data when provider mounts
  useEffect(() => {
    async function fetchUser() {
      try {
        const response = await fetch("https://api.example.com/users/1");
        const data = await response.json();
        setUser(data);
      } catch (err) {
        console.error("Failed to fetch user:", err);
      }
    }
    fetchUser();
  }, []);

  // 3. Provide user + updater to children
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

*** Then we wrap components tha need the context or their parent in   <UserProvider>
*** Then we call use context hook in files to access the context/useContext data const { user } = useContext(UserContext);
** So if context is like a mini crud operations organizer, create = UserProvider function definition, update = the function passed to value parameter of the Context, read = { user } = useContext(UserContext), and no actual delete.

# Some hooks
useState(), useEffect(), useContext(), useReducer(), useMemo().

# Tooling
# Libraries
# Folders and files




# To know
** Styles are mostly embedded via StyleSheet.create()
** Themes are passed via a combination of context and StyleSheet.create() usually
** Styles are created using StyleSheet.create() with a centralized theme file for colors, spacing, and fonts. For UI components, libraries like React Native Paper, React Native Elements, and NativeBase are widely used.

The device doesn’t understand react native, kotlin, flutter, 
Android only natively understands Java/Kotlin bytecode (via the ART runtime) and native machine code (via the NDK).

iOS only natively understands ARM machine code (compiled from Swift/Objective-C/C/C++).

Everything else — React Native, Flutter, Xamarin, etc. — must eventually turn into something the OS knows how to run.
So React Native apps bundle for instance:
Your JS code (compiled/minified for production)
A JS runtime (Hermes/JSC) for js code interpretation
Native bridge code (Java/Kotlin/Obj-C/Swift)
~At runtime, your JS runs inside that embedded engine, talks to the bridge, and the bridge talks to the OS’s native APIs, which the OS executes as native machine code.

# Basic structure
urlShortenerUI/
├── App.js
├── app.json
├── assets/
│   ├── images/
│   └── icons/
├── src/
│   ├── api/
│   │   └── index.js           # API calls (e.g., axios/fetch wrappers)
│   ├── components/
│   │   ├── common/            # Reusable UI components (Button, Input, etc.)
│   │   └── ShortUrlCard.js
│   ├── screens/
│   │   ├── HomeScreen.js
│   │   ├── ShortenScreen.js
│   │   ├── StatsScreen.js
│   │   └── NotFoundScreen.js
│   ├── navigation/
│   │   └── AppNavigator.js    # React Navigation setup
│   ├── context/
│   │   └── UrlContext.js      # Context providers (if needed)
│   ├── hooks/
│   │   └── useShortenUrl.js   # Custom hooks
│   ├── utils/
│   │   └── validators.js      # Utility functions
│   └── constants/
│       └── colors.js
├── package.json
└── README.md

# Feature first domain driven 
urlShortenerUI/
├── assets/                # images, fonts, static files
├── src/
│   ├── app/               # app bootstrap, navigation, providers
│   ├── features/          # feature modules (domain-driven)
│   ├── components/        # shared UI components
│   ├── services/          # API clients, storage, utils that talk to backend
│   ├── hooks/             # reusable hooks
│   ├── context/           # React contexts (auth, theme...)
│   ├── navigation/        # navigation containers/stacks
│   ├── config/            # environment config, constants
│   ├── styles/            # global styles, theme
│   ├── utils/             # small pure helpers
│   └── tests/             # unit / integration tests
├── App.js                 # app entry that wires src/app
├── package.json
└── app.json / expo.config.js

src/
├─ navigation/
│  └─ AppNavigator.tsx       # Stack: Shorten, UrlsList, Stats
├─ features/shortener/
│  ├─ screens/
│  │  ├─ ShortenScreen.tsx
│  │  ├─ UrlsListScreen.tsx
│  │  └─ StatsScreen.tsx
│  ├─ components/
│  │  ├─ PasteButton.tsx
│  │  ├─ ResultRow.tsx
│  │  └─ UrlRow.tsx
│  ├─ hooks/
│  │  └─ useShortener.ts    # encapsulate API calls + logic
│  └─ services/
│     └─ shortener.service.ts
├─ components/               # shared UI components (Button, Input)
├─ services/                 # global API client (axios instance)
├─ hooks/                    # generic hooks (useDebounce, useClipboard)
├─ styles/
└─ utils/

# Git
## Git Workflow for Team Collaboration

| Step | Action                                | Command / Notes                                                                              |
|------|---------------------------------------|----------------------------------------------------------------------------------------------|
| 1    |**Clone the repo** *(first time only)* | `git clone https://github.com/org/project.git`                                               |
| 2    | **Pull latest `main`**                | `git checkout main` → `git pull origin main`                                                 |
| 3    | **Create a new branch**               | `git checkout -b feature/your-feature-name`                                                  |
| 4    | **Work & commit often**               | `git add <files>` → `git commit -m "feat: message"`                                          |
| 5    | **Update branch with latest `main`**  | `git checkout main` → `git pull origin main` → `git checkout your-branch` → `git merge main` |
| 6    | **Push branch to remote**             | `git push origin your-branch`                                                                |
| 7    | **Create Pull Request (PR)**          | Do this on GitHub/GitLab; include title, description, and reviewers                          |
| 8    | **Address review feedback**           | Make edits, commit, push again                                                               |
| 9    | **Merge after approval**              | Merge PR into `main`, delete branch after merge                                              |
