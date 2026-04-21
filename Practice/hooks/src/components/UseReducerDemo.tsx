import { useReducer } from 'react';

type State = { count: number };
type Action = { type: 'inc' } | { type: 'dec' } | { type: 'reset' };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'inc': return { count: state.count + 1 };
    case 'dec': return { count: state.count - 1 };
    case 'reset': return { count: 0 };
    default: return state;
  }
}

export default function UseReducerDemo() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div className="card">
      <h2>useReducer</h2>
      <p>Alternative to useState for managing complex state logic in components.</p>
      <div className="demo-box">
        <p>Count: <span className="badge">{state.count}</span></p>
        <div className="flex gap-small">
          <button className="btn" onClick={() => dispatch({ type: 'inc' })}>+</button>
          <button className="btn" onClick={() => dispatch({ type: 'dec' })}>-</button>
          <button className="btn btn-secondary" onClick={() => dispatch({ type: 'reset' })}>Reset</button>
        </div>
      </div>
    </div>
  );
}
