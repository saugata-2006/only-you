
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  LockKeyhole,
  Eye,
  EyeOff,
  Sparkles,
  Stars,
  ArrowRight,
  Image,
  ArrowDown ,
  Play  
} from "lucide-react";
import "./App.css";

function App() {
  const [showNoMessage, setShowNoMessage] = useState(false);
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);

  const SECRET_PASSWORD = "19/march/2026";

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !password.trim()) {
      setError("Hey! Don't leave anything empty 🥺");
      return;
    }

    if (password !== SECRET_PASSWORD) {
      setError("Oops! That's not our little secret 💗");
      return;
    }

    setPage(1);
  };

  return (
    <main className="login-page">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <div className="stars">
        {Array.from({ length: 35 }).map((_, i) => (
          <span
            key={i}
            className="star"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              animationDelay: `${(i % 5) * 0.6}s`,
            }}
          >
            ✦
          </span>
        ))}
      </div>

      <div className="floating-hearts">
        {Array.from({ length: 12 }).map((_, i) => (
          <Heart
            key={i}
            className="floating-heart"
            fill="currentColor"
            style={{
              left: `${(i * 19 + 5) % 100}%`,
              animationDelay: `${i * 1.2}s`,
              animationDuration: `${8 + (i % 4) * 2}s`,
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {page === 0 && (
          <motion.section
            key="login"
            className="login-card"
            initial={{ opacity: 0, y: 35, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <motion.div
              className="heart-icon"
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Heart fill="currentColor" size={31} />
            </motion.div>

            <div className="tiny-label">
              <Sparkles size={13} />
              A LITTLE SECRET FOR YOU
              <Sparkles size={13} />
            </div>

            <h1>Hello, <span>Beautiful!</span></h1>

            <p className="subtitle">
              Someone has prepared something special just for you...
            </p>

            <form onSubmit={handleLogin}>
              <label>Your lovely name</label>
              <input
                type="text"
                placeholder="Enter your name..."
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <label>Our little secret</label>
              <div className="password-box">
                <LockKeyhole size={17} />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter secret password..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="eye-button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {error && <p className="error-message">{error}</p>}

              <motion.button
                className="login-button"
                type="submit"
                whileHover={{ scale: 1.035 }}
                whileTap={{ scale: 0.96 }}
              >
                Open Your Surprise
                <Heart size={17} fill="currentColor" />
              </motion.button>
            </form>

            <div className="bottom-note">
              <Heart size={12} fill="currentColor" />
              Made with a little extra love
              <Heart size={12} fill="currentColor" />
            </div>
          </motion.section>
        )}

        {page === 1 && (
          <motion.section
            key="welcome"
            className="welcome-card"
            initial={{ opacity: 0, scale: 0.7, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="welcome-heart"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 8, -8, 0],
              }}
              transition={{ repeat: Infinity, duration: 2.5 }}
            >
              💗
            </motion.div>

            <Stars size={25} className="welcome-stars" />

            <p className="welcome-small">A LITTLE WORLD FOR YOU</p>

            <h1>Finally, you're here...</h1>

            <h2>{name} ❤️</h2>

            <p>
              I've been waiting for this moment.
              <br />
              This little world has been created
              <br />
              with lots of love, just for you.
            </p>

            <div className="welcome-divider">
              <span>✧</span> <Heart size={13} fill="currentColor" /> <span>✧</span>
            </div>

            <p className="journey-text">
              Are you ready to discover your surprise?
            </p>

            <motion.button
              className="login-button journey-button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPage(2)}
            >
              Begin Our Journey
              <ArrowRight size={18} />
            </motion.button>
          </motion.section>
        )}

        {page === 2 && (
          <motion.section
            key="wish"
            className="welcome-card"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
          >
            <motion.div
              className="welcome-heart"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              ✨
            </motion.div>

            <p className="welcome-small">A BRAND NEW CHAPTER</p>

            <h1 className="new-year-title">
              Happy New Year
            </h1>

            <h2 className="year-text">2027 ❤️</h2>

            <p>
              New year, new memories,
              <br />
              new dreams and countless little moments.
              <br />
              But one wish remains the same...
            </p>

            <div className="welcome-divider">
              <span>✧</span> <Heart size={13} fill="currentColor" /> <span>✧</span>
            </div>

            <p className="journey-text">
              I want you in every beautiful chapter ahead.
            </p>
            <button
  className="login-button journey-button"
  onClick={() => setPage(7)}
>
  Explore Our Memories
  <ArrowRight size={18} />
</button>
          </motion.section>
        )}




        {page === 7 && (
  <motion.section
    key="first-moment"
    className="welcome-card"
    initial={{ opacity: 0, y: 35 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -25 }}
  >
    <div className="welcome-heart">🧿</div>

    <p className="welcome-small">THE FIRST MOMENT OF 2027</p>

    <h1>I wanna start the</h1>
    <h2>“First moment”</h2>
    <h1>of the year with</h1>

    <h2 className="year-text">YOU ❤️</h2>

    <p>
      Because every beautiful beginning
      <br />
      feels better when you're beside me.
    </p>

    <div className="welcome-divider">
      ✧ <Heart size={13} fill="currentColor" /> ✧
    </div>

    <button
      className="login-button journey-button"
      onClick={() => setPage(3)}
    >
      Let's Make Memories
      <ArrowRight size={18} />
    </button>
  </motion.section>
)}
     


        {page === 3 && (
          <motion.section
            key="memories"
            className="memories-section"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
          >
            <div className="memory-heading">
              <span>✧ A LITTLE SCRAPBOOK ✧</span>
              <h1>Our Little Memories</h1>
              <p>Some moments deserve to stay forever... 💗</p>
            </div>

            <div className="memory-grid">
              {[
                {
    image: import.meta.env.BASE_URL + "images/photo1.jpeg",
    title: "A Beautiful Beginning",
    caption: "Every beautiful story starts somewhere.",
    rotate: "-3deg",
  },
  {
    image: import.meta.env.BASE_URL + "images/photo2.jpeg",
    title: "Little Happiness",
    caption: "It's the little things that matter most.",
    rotate: "3deg",
  },
  {
   image: import.meta.env.BASE_URL + "images/photo3.jpeg",
    title: "My Favourite Moments",
    caption: "Some memories never fade away.",
    rotate: "-2deg",
  },
  {
    image: import.meta.env.BASE_URL + "images/photo4.jpeg",
    title: "Forever Special",
    caption: "You make ordinary moments magical.",
    rotate: "2deg",
  },
              ].map((memory, index) => (
                <motion.div
                  className="memory-card"
                  key={memory.title}
                  initial={{ opacity: 0, y: 35 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -8, rotate: 0 }}
                  style={{ "--card-rotate": memory.rotate }}
                >
                  <div className="memory-photo">
                    <img
    src={memory.image}
    alt={memory.title}
  />
                  </div>

                  <h3>{memory.title}</h3>
                  <p>{memory.caption}</p>
                </motion.div>
              ))}
            </div>

            <div className="memory-bottom">
              <p>And the best memories are still waiting to be made... ♡</p>

              <motion.button
                className="login-button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setPage(4)}
              >
                One More Surprise
                <ArrowRight size={18} />
              </motion.button>
            </div>
          </motion.section>
        )}

        {page === 4 && (
  <motion.section
    key="video"
    className="welcome-card video-card"
    initial={{ opacity: 0, y: 40, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: -30 }}
    transition={{ duration: 0.8 }}
  >
    <motion.div
      className="welcome-heart"
      animate={{ scale: [1, 1.15, 1] }}
      transition={{ repeat: Infinity, duration: 2 }}
    >
      🎬
    </motion.div>

    <p className="welcome-small">A MOMENT JUST FOR YOU</p>

    <h1>Some Feelings Are Better Seen...</h1>

    <p className="video-description">
      Words can never explain everything.
      <br />
      So here's a little something from my heart. 💗
    </p>

    <div className="video-placeholder">
  <video
    ref={videoRef}
    playsInline
    controls
    preload="metadata"
    poster={import.meta.env.BASE_URL + "images/video-cover.jpg"}
    onPlay={() => setIsPlaying(true)}
    onPause={() => setIsPlaying(false)}
    onEnded={() => setIsPlaying(false)}
  >
    <source
  src={import.meta.env.BASE_URL + "videos/our-moments.mp4"}
  type="video/mp4"
/>
  </video>

  {!isPlaying && (
    <button
      className="custom-play-button"
      onClick={() => videoRef.current?.play()}
      aria-label="Play video"
    >
      <Play size={32} fill="currentColor" />
    </button>
  )}
</div>

    <p className="video-note">
      Every second has a little piece of my heart. ♡
    </p>

    <button
      className="login-button journey-button"
      onClick={() => setPage(5)}
    >
      Read Something Special
      <ArrowRight size={18} />
    </button>
  </motion.section>
)}  

{page === 5 && (
  <motion.section
    key="letter"
    className="letter-section"
    initial={{ opacity: 0, y: 40, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    transition={{ duration: 0.9 }}
  >
    <motion.div
      className="letter-heart"
      animate={{ scale: [1, 1.15, 1] }}
      transition={{ repeat: Infinity, duration: 2 }}
    >
      💌
    </motion.div>

    <p className="welcome-small">A LETTER FROM MY HEART</p>

    <div className="letter-paper">
      <span className="letter-top">To My Favourite Person,</span>

      <h1>My Dearest {name} ❤️</h1>

      <p>
        As this new year begins, I just want you to know
        how special you are to me.
      </p>

      <p>
        You make ordinary days feel beautiful.
        Your smile can make my worst days better,
        and even the smallest moments with you
        become memories I never want to lose.
      </p>

      <p>
        I don't know what the future holds,
        but I know one thing —
        I want to keep making beautiful memories with you.
      </p>

      <p>
        Through every little fight, every laugh,
        every misunderstanding and every new beginning,
        I hope we keep choosing each other.
      </p>

      <p>
        Thank you for being you.
        Thank you for being a beautiful part of my life.
      </p>

      <h2>Happy New Year, My Love! ❤️</h2>

      <div className="letter-sign">
        With all my love,
        <br />
        Yours Forever ♡
      </div>

      <div className="letter-decoration">✧･ﾟ: *✧･ﾟ:* ♡ *:･ﾟ✧*:･ﾟ✧</div>
    </div>

    <p className="final-message">
      No matter how many pages life writes,
      I hope we're always in the same story. ❤️
    </p>

    <button
      className="login-button journey-button"
      onClick={() => setPage(6)}
    >
      Relive This Moment
      <Heart size={18} fill="currentColor" />
    </button>
  </motion.section>
)}

{page === 6 && (
  <motion.section
    key="thankyou-letter"
    className="letter-section"
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -30 }}
  >
    <div className="letter-paper">
      <span className="letter-top">
        A LITTLE NOTE FROM MY HEART ❤️
      </span>

      <h1>Thank You & Sorry </h1>

      <p>
        ২০২৬ এর শেষ প্রান্তে তোমাকে আমি just দুটো কথা বলতে চাই প্রিয় —
        "Thank u" আর "sorry".....!
      </p>

      <h2>Thank You ❤️</h2>

      <p>
        Thank u আমার জীবনে আসার জন্য,
        আমাকে এতটা ভালোবাসার জন্য,
        Thank u এই ছেড়ে যাওয়ার যুগেও আমার পাশে থেকে
        সবটা দিয়ে আগলে রাখার জন্য,
        Thank u আমার রাগ অভিমান সব সহ্য করার জন্য।
      </p>

      <h2>And Sorry 🥺</h2>

      <p>
        Sorry তোমাকে কষ্ট দেওয়ার জন্য,
        Sorry তোমার কথার অবাধ্য হওয়ার জন্য,
        Sorry তোমাকে অযথা রাগ দেখানোর জন্য।
      </p>

      <p>
        কিন্তু হ্যাঁ, যতই নতুন বছর আসুক আমি সেই পুরোনো
        তোমাকেই এভাবেই অসম্ভব ভালোবেসে যেতে চাই আমৃত্যু।
        😘🧿
      </p>

      <h2>Forever & Always ❤️</h2>

      <div className="letter-sign">
        শুধু তোমারই,
        <br />
        আমৃত্যু ❤️
      </div>
    </div>

    <button
      className="login-button journey-button"
      onClick={() => setPage(8)}
    >
      Back to Previous Letter
      <ArrowRight size={18} />
    </button>
  </motion.section>
)}


{page === 8 && (
  <motion.section
    key="final-question"
    className="letter-section"
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
  >
    <motion.div
      className="letter-paper"
      initial={{ scale: 0.9 }}
      animate={{ scale: 1 }}
    >
      <span>💌 A LITTLE QUESTION 💌</span>

      <h1>One Last Thing...</h1>

      <h2>Will you give me a reply? 🥺❤️</h2>

      <p>
        I've made this little world just for you.
        Now I'm waiting for one little response from you. ❤️
      </p>

      <div className="final-question-buttons">
        <button
          className="login-button"
          onClick={() => {
            window.location.href =
              "https://wa.me/917679048647?text=" +
              encodeURIComponent("Yes ❤️ I have something to say...");
          }}
        >
          YES ❤️
        </button>

        <button
  type="button"
  className="no-button"
  onClick={() => setShowNoMessage(true)}
>
  NO 🙈
</button>
      </div>

      {showNoMessage && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="no-message"
        >
          It's okay... take your time. I'll wait for your reply. 🥺❤️
        </motion.p>
      )}
    </motion.div>
  </motion.section>
)}

         </AnimatePresence>

      <footer className="page-footer">
        A tiny universe made just for you ♡
      </footer>
    </main>
  );
}


export default App;
