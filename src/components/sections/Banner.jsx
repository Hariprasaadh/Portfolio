import { useState, useEffect, useCallback, memo } from "react";
import { Container, Row, Col } from "react-bootstrap";
import resume from "../../assets/resume.pdf";
import { ArrowRightCircle } from "react-bootstrap-icons";
import { motion } from "framer-motion";

// Static - keeps `tick` stable between renders.
const TO_ROTATE = ["ML Engineer", "GenAI Enthusiast", "Web Developer"];
const PERIOD = 2000;

export const Banner = memo(() => {
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState("");
  const [delta, setDelta] = useState(300);

  // Memoized tick function
  const tick = useCallback(() => {
    const i = loopNum % TO_ROTATE.length;
    const fullText = TO_ROTATE[i];
    const updatedText = isDeleting
      ? fullText.substring(0, text.length - 1)
      : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setDelta(100);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setDelta(PERIOD);
    } else if (isDeleting && updatedText === "") {
      setIsDeleting(false);
      setLoopNum((prev) => prev + 1);
      setDelta(300);
    }
  }, [loopNum, isDeleting, text]);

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
                AI Intern @ UBS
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
                Software Developer with expertise in Machine Learning, Generative AI, and Agentic AI
                systems. Skilled in designing scalable software architectures, high-performance
                backend systems, and cloud-native applications. Experienced in building end-to-end
                AI solutions, deploying machine learning models at scale, and delivering
                production-ready products through sound system design and engineering best
                practices.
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
              <a href="#projects" className="ghost-cta">
                View projects
              </a>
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
              <div className="agent-card" aria-hidden="true">
                <span className="agent-dot" /> agent.run()
                <code>
                  <b>agents</b> → reasoning · retrieval · tools
                  <br />
                  every step <b>traced</b> &amp; observable
                </code>
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
});

Banner.displayName = "Banner";
