import { useImperativeHandle, useRef, forwardRef, useState } from 'react';

const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    shake: () => {
       if(inputRef.current) {
         inputRef.current.style.transform = 'translateX(10px)';
         setTimeout(() => inputRef.current!.style.transform = 'translateX(-10px)', 100);
         setTimeout(() => inputRef.current!.style.transform = 'translateX(0)', 200);
       }
    }
  }));

  return <input ref={inputRef} className="input-field" placeholder="I have custom methods" />;
});

export default function UseImperativeHandleDemo() {
  const customInputRef = useRef<any>(null);

  return (
    <div className="card">
      <h2>useImperativeHandle</h2>
      <p>Customizes the instance value that is exposed to parent components when using ref.</p>
      <div className="demo-box">
        <CustomInput ref={customInputRef} />
        <div className="flex gap-medium mt-medium">
          <button className="btn" onClick={() => customInputRef.current?.focus()}>Focus</button>
          <button className="btn btn-secondary" onClick={() => customInputRef.current?.shake()}>Shake</button>
        </div>
      </div>
    </div>
  );
}
