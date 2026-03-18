import { useState, useEffect, useCallback, memo } from "react";
import { Container, Row, Col } from "react-bootstrap";
import resume from "../assets/resume.pdf";
import { ArrowRightCircle } from "react-bootstrap-icons";
import { motion } from "framer-motion";

export const Banner = memo(() => {
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState("");
  const [delta, setDelta] = useState(300);
  const toRotate = ["ML Engineer", "GenAI Enthusiast", "Web Developer"];
  const period = 2000;

  // Memoized tick function
  const tick = useCallback(() => {
    const i = loopNum % toRotate.length;
    const fullText = toRotate[i];
    const updatedText = isDeleting
      ? fullText.substring(0, text.length - 1)
      : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setDelta(100);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setDelta(period);
    } else if (isDeleting && updatedText === "") {
      setIsDeleting(false);
      setLoopNum(prev => prev + 1);
      setDelta(300);
    }
  }, [loopNum, isDeleting, text, toRotate, period]);

  useEffect(() => {
    const ticker = setInterval(tick, delta);
    return () => clearInterval(ticker);
  }, [tick, delta]);

  // Memoized click handler
  const handleResumeClick = useCallback(() => {
    window.open(resume, "_blank");
  }, []);

  return (
    <section className="banner" id="home">
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={6} xl={7}>
            <motion.div 
              className="banner-content"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.span 
                className="tagline"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Welcome to my Portfolio
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                {`Hi! I'm K. Hariprasaadh`}{" "}
                <span
                  className="txt-rotate"
                  data-period="1000"
                  data-rotate='["ML Engineer", "GenAI Enthusiast"]'
                >
                  <br />
                  <span className="wrap">{text}</span>
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                I am a highly motivated and adaptable individual with a deep passion
                for AI, machine learning, and computer vision. Always eager to learn,
                innovate, and solve complex problems, I thrive in challenging
                environments that push me to grow. With a strong analytical mindset
                and a commitment to excellence, I continuously seek opportunities to
                make a meaningful impact through technology and innovation.
              </motion.p>
              <motion.button 
                onClick={handleResumeClick} 
                aria-label="View Resume"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                Check my Resume <ArrowRightCircle />
              </motion.button>
            </motion.div>
          </Col>
          <Col xs={12} md={6} xl={5}>
            <motion.div 
              className="banner-img-container"
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.5, type: "spring", stiffness: 100 }}
            >
              <img
                src="/hari.jpg"
                alt="Hariprasaadh K - ML Engineer and GenAI Enthusiast"
                className="img-fluid rounded-circle shadow-lg banner-img"
                loading="eager"
                decoding="async"
              />
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
});

Banner.displayName = 'Banner';