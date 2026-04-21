import './index.css';
import UseStateDemo from './components/UseStateDemo';
import UseEffectDemo from './components/UseEffectDemo';
import UseRefDemo from './components/UseRefDemo';
import UseMemoDemo from './components/UseMemoDemo';
import UseCallbackDemo from './components/UseCallbackDemo';
import UseReducerDemo from './components/UseReducerDemo';
import UseContextDemo from './components/UseContextDemo';
import UseLayoutEffectDemo from './components/UseLayoutEffectDemo';
import UseTransitionDemo from './components/UseTransitionDemo';
import UseIdDemo from './components/UseIdDemo';
import UseImperativeHandleDemo from './components/UseImperativeHandleDemo';
import UseDeferredValueDemo from './components/UseDeferredValueDemo';
import CustomHookDemo from './components/CustomHookDemo';
import LocalStorageDemo from './components/LocalStorageDemo';

function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>React Hooks Mastery</h1>
        <p>A comprehensive visual guide to modern React functional hooks.</p>
      </header>

      <div className="grid">
        <LocalStorageDemo />
        <CustomHookDemo />
        <UseStateDemo />
        <UseEffectDemo />
        <UseRefDemo />
        <UseMemoDemo />
        <UseCallbackDemo />
        <UseReducerDemo />
        <UseContextDemo />
        <UseLayoutEffectDemo />
        <UseTransitionDemo />
        <UseIdDemo />
        <UseImperativeHandleDemo />
        <UseDeferredValueDemo />
      </div>

      <footer className="mt-large text-center op-muted pt-medium">
        <p>Built with ❤️ using React 18 & Vanilla CSS</p>
      </footer>
    </div>
  );
}

export default App;