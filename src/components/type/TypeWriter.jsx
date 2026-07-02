import { Typewriter } from 'react-simple-typewriter';

const TypeWriter = () => {
  return (

    <>
    <div className="right-column-content">
      <h1 className="hero-title">
        Hi! I'm{' '}
        <span className="typing-text">
          <Typewriter
            words={['Gourab Bardhan.', 'a React Frontend Developer.']}
            loop={true}
            cursor
            cursorStyle="_"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1500}
          />
        </span>
      </h1>
      
      <p className="hero-description">
        I am a passionate Frontend Developer specializing in React.js. I love turning complex problems into beautiful, user-friendly digital experiences.
      </p>
    </div>

    </>
  );
};

export default TypeWriter;
