import React, { useState } from 'react';
import { Linkedin, ThumbsUp, MessageSquare, Repeat, Send, Heart, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const LinkedInPosts = () => {
  const profileUrl = "https://www.linkedin.com/in/manas-shrivastav-8a19313bb?utm_source=share_via&utm_content=profile&utm_medium=member_android";

  const posts = [
    {
      id: 1,
      date: "1 week ago",
      text: "📜 Certification Achievement Unlocked! I'm happy to share that I have completed the AI Practitioner: Ready to Use AI certification through IBM SkillsBuild. This course provided valuable insights into AI, its practical use cases, and how emerging technologies are shaping the future. Looking forward to leveraging these skills in my academic and professional journey. Thank you @IBM for this learning opportunity. #IBMSkillsBuild #AI #Developer #StudentDeveloper #CareerGrowth #Technology",
      likes: 6,
      comments: 0,
      reposts: 0,
      isLiked: false,
    },
    {
      id: 2,
      date: "6 days ago",
      text: "Proud to have earned my Python for Beginners certificate from Simplilearn SkillUp! 🐍 Every step in learning programming brings new opportunities to grow and build innovative solutions. #Python #Developer #Programming #TechSkills #CareerGrowth",
      likes: 4,
      comments: 0,
      reposts: 0,
      isLiked: false,
    },
    {
      id: 3,
      date: "5 days ago",
      text: "Thrilled to share that I am officially Google Analytics certified! 📊 Looking forward to putting these data-driven insights to work and transforming raw metrics into actionable strategies. #GoogleAnalytics #DataAnalytics #ContinuousLearning #DigitalMarketing",
      likes: 5,
      comments: 0,
      reposts: 0,
      isLiked: false,
    }
  ];

  const [postList, setPostList] = useState(posts);

  const handleLike = (id, e) => {
    e.stopPropagation();
    setPostList(postList.map(post => {
      if (post.id === id) {
        return {
          ...post,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          isLiked: !post.isLiked
        };
      }
      return post;
    }));
  };

  return (
    <section id="linkedin" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute left-0 bottom-1/4 w-80 h-80 bg-blueGlow/5 rounded-full blur-[120px] -z-10" />

      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white inline-flex items-center gap-3">
          <span className="w-12 h-[2px] bg-blueGlow"></span>
          LINKEDIN FEED
          <span className="w-12 h-[2px] bg-blueGlow"></span>
        </h2>
        <p className="text-gray-400 font-mono text-xs mt-2 uppercase tracking-[0.3em]">
          Latest professional posts & activity
        </p>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {postList.map((post, idx) => {
          const delayClass = idx % 3 === 0 
            ? "animate-float" 
            : idx % 3 === 1 
              ? "animate-float-delayed-1" 
              : "animate-float-delayed-2";
          return (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => window.open(profileUrl, '_blank')}
              className={`glass-card border border-white/5 rounded-3xl p-6 flex flex-col justify-between cursor-pointer hover:border-blueGlow/45 hover:shadow-[0_0_25px_rgba(224,122,95,0.2)] transition-all duration-300 ${delayClass}`}
            >
              <div>
                {/* Header: User Profile */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-blueGlow/30">
                      <img
                        src="/profile.jpeg"
                        alt="Manas Shrivastav"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="text-left">
                      <h4 className="text-sm font-bold text-white leading-tight">MANAS SHRIVASTAV</h4>
                      <p className="text-[10px] text-gray-400 font-mono leading-tight">{post.date}</p>
                    </div>
                  </div>
                  <Linkedin className="w-5 h-5 text-blue-400" />
                </div>

                {/* Content: Post Text */}
                <p className="text-xs text-gray-300 text-left leading-relaxed mb-6 whitespace-pre-line font-sans">
                  {post.text}
                </p>
              </div>

              <div>
                {/* Footer Stats */}
                <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono border-t border-white/5 pt-4 mb-3">
                  <div className="flex items-center gap-1">
                    <ThumbsUp className="w-3.5 h-3.5 text-blue-400" />
                    <span>{post.likes} reactions</span>
                  </div>
                  <div className="flex gap-2">
                    <span>{post.comments} comments</span>
                    <span>•</span>
                    <span>{post.reposts} reposts</span>
                  </div>
                </div>

                {/* Footer Action Buttons */}
                <div className="flex justify-between items-center text-xs text-gray-400 border-t border-white/5 pt-3">
                  <button
                    onClick={(e) => handleLike(post.id, e)}
                    className={`flex items-center gap-1.5 hover:text-blue-400 transition-colors duration-200 ${post.isLiked ? 'text-blue-400 font-semibold' : ''}`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>Like</span>
                  </button>
                  <button className="flex items-center gap-1.5 hover:text-cyanGlow transition-colors duration-200">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Comment</span>
                  </button>
                  <button className="flex items-center gap-1.5 hover:text-cyanGlow transition-colors duration-200">
                    <Repeat className="w-3.5 h-3.5" />
                    <span>Repost</span>
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-12 text-center">
        <a
          href={profileUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-[0_0_15px_rgba(224,122,95,0.3)] hover:shadow-[0_0_25px_#E07A5F] hover:-translate-y-0.5 transition-all duration-300"
        >
          View Full LinkedIn Profile <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};

export default LinkedInPosts;
