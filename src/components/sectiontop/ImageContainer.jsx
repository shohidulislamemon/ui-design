import { useRef, useEffect } from "react";
import RightCard from './RightCard';

const ImageContainer = (props) => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    let current = 0;
    let target = 0;
    let ease = 0.1;

    const onWheel = (e) => {
      e.preventDefault();
      target += e.deltaY;
    };

    const smoothScroll = () => {
      current += (target - current) * ease;
      el.scrollLeft = current;
      requestAnimationFrame(smoothScroll);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    smoothScroll();

    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div
      id="right"
      ref={scrollRef}
      className="h-full w-2/3 p-4 rounded-4xl flex flex-nowrap gap-10 overflow-x-auto no-scrollbar"
    >
      {props.users.map((e, idx) => (
        <RightCard
          key={idx}
          id={idx}
          img={e.img}
          tag={e.tag}
          intro={e.intro}
          color={e.color}
        />
      ))}
    </div>
  );
};

export default ImageContainer;
