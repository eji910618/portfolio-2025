import React from 'react';
import FloatingText from '../animations/FloatingText';

const MainHero = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <h1 className="flex">
        <FloatingText text="Structure" duration="2.5" />
        <FloatingText text="&" className="alex-brush-regular" duration="3.5" />
        <FloatingText text="Flow" />
      </h1>
      <p className="text-sm text-center font-medium">
        구조와 흐름을 중요하게 생각하는
        <br />
        Web Publisher, Frondend Developer 엄지인의 포트폴리오입니다.
      </p>
    </div>
  );
};

export default MainHero;
